"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=004'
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
    p.set_default_timeout(20000)
    p.goto(url+'&scene=ile.typo&mode=souvenir&speed=0.25#catalogue')
    def ready():
        p.wait_for_function("player.items.length && player.items.every(x=>x.ready)")
    def idle():
        p.wait_for_function("player.items.length && player.items.every(x=>x.ready)&& !player.busy && !player.run")
    def move(n):
        p.evaluate("t=>seek(t)",n)
        idle()
    def pose():
        return p.frames[1].evaluate("getComputedStyle(document.querySelector('#trail107 svg')).transform")
    ready()
    p.wait_for_timeout(600)
    print(p.evaluate('player.pos'),errors)
    assert 20<p.evaluate('player.pos')<400
    p.click('#pause')
    idle()
    move(2450)
    before=pose()
    p.wait_for_timeout(200)
    assert pose()==before
    p.click('#nextStep')
    idle()
    assert abs(p.evaluate('player.pos')-2466.67)<1
    assert pose()!=before
    p.click('#prevStep')
    idle()
    print(before,pose())
    assert pose()==before
    with p.expect_download() as download:
        p.click('#capture')
    data=download.value.path().read_bytes()
    assert b'trail107' in data and b'<script' not in data
    with browser.new_page(viewport={'width':551,'height':634}) as image:
        image.route('**/*',lambda r:r.fulfill(body=data,content_type='image/svg+xml'))
        image.goto('https://atelier.test/image.svg')
        assert image.locator('foreignObject').bounding_box()['width']>300
        assert image.locator('#trail107 svg').first.is_visible()
    p.select_option('#speed','1')
    p.evaluate("openScene(byId('ile.trampoline'),'reaction',3400)")
    p.select_option('#compare','phase')
    ready()
    move(580)
    print([f.evaluate("document.querySelector('#home').dataset.caught") for f in p.frames[1:]])
    assert sorted(f.evaluate("document.querySelector('#home').dataset.caught") for f in p.frames[1:])==['flight','foot']
    p.select_option('#otherPhase','9600')
    ready()
    move(540)
    assert 'relief' in [f.evaluate("document.querySelector('#home').dataset.caught") for f in p.frames[1:]]
    p.select_option('#compare','')
    p.evaluate("openScene(byId('absence.concert'))")
    ready()
    move(1400)
    move(800)
    assert p.frames[1].locator('#field').get_attribute('data-scene')=='concert'
    p.click('#loop')
    p.click('#pause')
    p.wait_for_function('player.pos>1000')
    p.wait_for_function('player.pos<600')
    ready()
    assert len(p.frames)==2
    p.click('#leave')
    p.wait_for_function('!player.items.length')
    assert not errors,errors
    p.goto(url+'&scene=ile.transfer&mode=reaction&pause=1100#catalogue')
    idle()
    assert p.frames[1].locator('#cancel120').bounding_box()['width']>80
    p.click('#leave')
    p.wait_for_function("document.activeElement.dataset.play==='ile.transfer' && document.activeElement.dataset.mode==='reaction' && !player.items.length")
    p.fill('input','coucou')
    p.click('[data-play="duo.hello"]')
    ready()
    p.click('#queue')
    p.wait_for_function("current.c.id==='ile.wave' && player.items[0]?.ready")
    assert p.evaluate('player.list.length')==2
    p.click('#sound')
    ready()
    p.click('#pause')
    p.click('#leave')
    assert not errors,errors
    print('OK')
