"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/archipel.html?v=020'
errors = []
def serve(route):
    req = urlsplit(route.request.url)
    if req.hostname != 'atelier.test':
        errors.append(req.hostname)
        return route.abort()
    route.fulfill(path=root/req.path.lstrip('/')/('index.html' if req.path.endswith('/') else ''))

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page()
    p.route('**/*', serve)
    p.on("console",lambda m: print(m.text[:180],flush=True) if m.type=="error" else None)
    p.on('pageerror', lambda e: errors.append(e.stack))
    p.set_default_timeout(45000)
    p.goto(url)
    p.wait_for_selector('iframe:visible')
    f=p.frames[-1]
    for w,h in [(1280,800),(390,844),(844,390)]:
        p.set_viewport_size(dict(width=w,height=h))
        f.wait_for_function('w=>innerWidth===w',arg=w)
        if os.getenv('PHOTO'):p.screenshot(path=f'/tmp/map{w}.png')
    p.emulate_media(reduced_motion='reduce')
    p.set_viewport_size(dict(width=390,height=844))
    assert f.locator('.escaleBtn:visible').count()==6
    p.mouse.move(185,395)
    p.mouse.down()
    p.mouse.move(132,350,steps=6)
    p.mouse.up()
    assert f.evaluate("document.querySelector('#archMap').style.transform.includes('-53px')")
    f.click('#centre')
    for b in f.locator('.escaleBtn:visible').all():
        b.click()
        f.click('#jouons')
        for _ in range(3):
            f.click('#choix button:first-child')
            assert f.inner_text('#escale h2').startswith(('le ','la '))
            f.click('#choix button')
    assert f.inner_text('#carnet span')=='6 / 6'
    f.click('.aeronef')
    if os.getenv('PHOTO'):p.screenshot(path='/tmp/secret.png')
    assert 'fraises' in f.inner_text('#escale h2')
    f.click('#jouons')
    f.click('#choix button:last-child')
    assert f.inner_text('#escale h2')=='la fraise'
    f.click('#choix button')
    for _ in range(4):
        f.click('#choix button:last-child')
        f.click('#choix button')
    assert f.inner_text('#carnet span')=='7 / 7'
    f.click('#carnet')
    assert f.locator('#route button:visible').count()==7
    f.click('#route button:first-child')
    f.click('#ferme')
    f.click('#plus')
    f.click('#centre')
    f.click('#quai')
    p.wait_for_selector('[href="archipel.html?v=020"]')
    assert not errors,errors
    browser.close()
