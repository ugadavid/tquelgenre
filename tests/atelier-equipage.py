"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=015'
errors = []
def serve(route):
    req = urlsplit(route.request.url)
    if req.hostname != 'atelier.test':
        errors.append(req.hostname)
        return route.abort()
    route.fulfill(path=root/req.path.lstrip('/'))

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page()
    p.route('**/*', serve)
    p.on("console",lambda m: print(m.text[:180],flush=True) if m.type=="error" else None)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(45000)
    p.goto(url+'#bureau')
    p.click('[data-play="arch.equipage"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    p.evaluate('pause()')
    p.click('#first')
    ready()
    def sample(t,n):
        p.evaluate('t=>seek(t)',t)
        ready(n)
        return [f.evaluate("""()=>{
          function box(s){
            const r=document.querySelector(s).getBoundingClientRect()
            return {x:r.x+r.width/2,y:r.y+r.height/2,top:r.top,bottom:r.bottom,width:r.width}
          }
          function opacity(s){return +getComputedStyle(document.querySelector(s)).opacity}
          return {land:box('.hIsland'),blue:box('#hBulle'),pink:box('#hPlume'),cap:box('#casquette'),
            shadow:box('.hLand g ellipse:last-child'),top:box('#mat').top,hand:opacity('#salut'),
            eye:box('#fourmi circle[fill="white"]'),hat:opacity('#casquette'),valise:box('#valise'),
            bag:opacity('#capitaine'),wheel:opacity('#barre'),sail:opacity('#voile'),
            leaf:+getComputedStyle(document.querySelectorAll('.envolLeaf')[8]).opacity,height:innerHeight,score:ui.idx}
        }""") for f in p.frames[1:]]
    def check(n):
        poses=[sample(t,n) for t in [0,1850,3600,5400,6500,7500,9100,9800]]
        for start,helm,gust,run,stop,blind,salute,end in zip(*poses):
            assert start['leaf']==1 and start['sail']==start['wheel']==start['bag']==0
            assert helm['wheel']==1 and helm['sail']==0
            assert gust['sail']==1 and gust['top']>0
            assert gust['blue']['x']-gust['pink']['x']<gust['blue']['width']
            assert gust['shadow']['x']<start['shadow']['x']
            assert run['valise']['x']<stop['valise']['x'] and stop['hat']==0
            assert blind['cap']['bottom']>blind['eye']['y']>salute['cap']['bottom']
            assert salute['hand']==1 and end['hand']==0
            assert start['land']==end['land'] and end['leaf']==end['score']==0
            print('Barre, voile, valise, visière et salut OK',start['height'])
        assert sample(0,n)==poses[0]
    check(1)
    p.goto(url+'&scene=arch.equipage&compare=format&pause=0#bureau')
    ready(2)
    check(2)
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.equipage"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    browser.close()
