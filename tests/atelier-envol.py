"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=014'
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
    p.click('[data-play="arch.envol"]')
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
          return {land:box('.hIsland'),blue:box('#hBulle'),leaf:box('.envolLeaf:last-child'),
            flowers:document.querySelectorAll('.hLand use[href="#hFlower"]').length,
            shown:[...document.querySelectorAll('.envolLeaf')].filter(el=>+getComputedStyle(el).opacity>.1).length,
            sky:box('.hSky'),height:innerHeight,score:ui.idx}
        }""") for f in p.frames[1:]]
    def check(n):
        poses={t:sample(t,n) for t in [0,800,1290,2700,3780,4410,6600]}
        for i in range(n):
            start,tap,back,high,low,peak,end=[row[i] for row in poses.values()]
            y=start['land']['y']
            assert tap['blue']['y']<start['blue']['y'] and back['land']==start['land']
            assert high['blue']['y']<tap['blue']['y'] and high['blue']['top']>0
            assert low['land']['y']>y>end['land']['y']>peak['land']['y']
            print('Marge',start['height'],start['land']['bottom'],low['land']['bottom'],peak['blue']['top'])
            assert low['land']['bottom']<low['height'] and peak['blue']['top']>0
            assert start['sky']==peak['sky']==end['sky'] and start['land']['width']==end['land']['width']
            assert end['flowers']==4 and start['shown']==0 and peak['shown']>2 and end['shown']==1
            assert abs(end['leaf']['x']-end['blue']['x'])<end['blue']['width']*.15
            assert abs(end['leaf']['y']-end['blue']['top'])<end['blue']['width']*.2
            assert end['score']==0
            print('Faux départ, poussée et feuille OK',end['height'])
        assert sample(0,n)==poses[0]
    check(1)
    p.goto(url+'&scene=arch.envol&compare=format&pause=0#bureau')
    ready(2)
    check(2)
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.envol"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    browser.close()
