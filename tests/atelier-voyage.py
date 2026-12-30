"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=019'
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
    p.click('[data-play="arch.voyage"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    p.evaluate('pause()')
    p.click('#first')
    ready()
    def check(t,*plans):
        p.evaluate('t=>seek(t)',t)
        ready(len(plans))
        for i,(f,plan) in enumerate(zip(p.frames[1:],plans)):
            v=f.evaluate("""()=>{const home=document.querySelector("#home");return [home.dataset.plan,home.dataset.caught,ui.idx,home.open,document.querySelector('#hPlay span')?.textContent]}""")
            print(t,v,flush=True)
            assert v[0]==plan
            if plan=='carte':assert not v[3] and v[2]==3 and f.evaluate("gameText.textContent===current().word && document.querySelector('#count').textContent.startsWith('04')")
            if t==700 and i:assert v[1]=='flight'
            if t==55400:assert v[4]=='Jouer' and v[2]==0
            if os.getenv('PHOTO') and t in (700,4600,15000,25200,37000,48000,55400):
                f.frame_element().screenshot(path=f'/tmp/g{i}-{t}.png')
    check(0,'depart')
    p.frames[1].click('#hPlay')
    p.wait_for_function('player.run')
    for t,plan in [(4600,'envol'),(15000,'equipage'),(25200,'traversee'),(37000,'revelation'),(48000,'retour'),(55400,'retour')]:
        check(t,plan)
    check(0,'depart')
    p.select_option('#escale','30900')
    ready()
    assert p.frames[1].evaluate("document.querySelector('#home').dataset.plan")=='revelation'
    p.select_option('#compare','spring')
    ready(2)
    check(700,'depart','trampoline')
    check(2100,'depart','depart')
    check(56920,'retour','retour')
    p.select_option('#compare','express')
    ready(2)
    check(4600,'envol','carte')
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.reprise"]')
    ready()
    check(0,'carte')
    assert not errors,errors
    browser.close()
