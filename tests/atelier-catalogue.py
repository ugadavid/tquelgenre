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
    p.goto(url+'#catalogue')
    assert p.locator('.entry').count()==73
    p.evaluate("localStorage.setItem('tquelgenre.swipe.labo.prefs.v1','témoin')")
    p.fill('input','valise')
    p.click('[data-fav="ile.transfer"]')
    p.click('[data-play="ile.transfer"][data-mode=reaction]')
    def ready():
        p.wait_for_function("document.querySelector('#playStatus').textContent!=='Préparation…'")
        assert p.inner_text('#playStatus')=='Aperçu sans score',p.inner_text('#playStatus')
        return p.frames[-1]
    def stamp():
        f=ready()
        f.wait_for_selector('#cancel120', state='visible')
        assert f.inner_text('#cancel120')=='DEMANDE ANNULÉE'
        assert f.evaluate("(()=>{try{localStorage.length;return false}catch{return true}})()")
    stamp()
    p.goto(url+'&scene=ile.transfer&mode=reaction#catalogue')
    stamp()
    p.click('#leave')
    p.click('.tabs a[href="#favoris"]')
    p.wait_for_selector('.entry:only-child')
    assert 'mutation' in p.inner_text('.entry')
    p.click('.tabs a[href="#recents"]')
    p.wait_for_selector('#forget')
    p.click('#forget')
    assert not p.locator('.entry').count()
    p.set_viewport_size(dict(width=390,height=844))
    p.fill("input","coucou")
    assert p.locator(".entry").count()==2
    p.click('[data-play="duo.hello"]')
    assert ready().locator("#field").bounding_box()["height"]>200
    p.click("#leave")
    p.fill("input","")
    p.click('.tabs a[href="#catalogue"]')
    p.select_option("select >> nth=1",label="Souvenir")
    assert p.locator(".entry").count()==5
    p.click("#random")
    assert p.evaluate("current.mode")=="souvenir"
    ready()
    p.click("#leave")
    p.set_viewport_size(dict(width=1280,height=800))
    cases=p.evaluate("""catalogue.flatMap(c=>[[c.id,'scene',c.cue,null],
        ...(c.variants?(c.id==='ile.trampoline'?variants.map(v=>[v[2],v[0]]):[[c.cue,Object.keys(c.variants)[0]]]).map(([t,k])=>[c.id,'reaction',t,k]):[]),
        ...(c.carry?[[c.id,'souvenir',0,null]]:[])])""")
    assert len(cases)==100
    for key,mode,t,kind in reversed(cases):
        print(key,mode,t,flush=True)
        p.evaluate("([id,m,t])=>{openScene(byId(id),m,t);pause();player.pos=m==='reaction'?800:Math.min(350,player.end/2)}",[key,mode,t])
        f=ready()
        p.wait_for_function('player.items[0]?.ready && !player.busy')
        if kind:
            f.wait_for_selector('#home[data-caught='+kind+']',timeout=3000)
        elif mode=='souvenir':
            f.wait_for_selector('#sock103,#star104,#night105,#read106,#trail107',state='attached',timeout=3000)
        elif key.startswith("fete."):
            assert f.locator('#partyPads .playing').count()==1
        elif key.startswith(('absence.','duo.')):
            assert f.evaluate("document.querySelector('#field').dataset.scene")==key.split('.')[1]
        elif key in ('arch.voyage','arch.reprise'):
            assert f.is_visible('.hIsland')
        elif key=='arch.retour':
            assert f.locator('#gouter').count()==1 and not f.is_visible('#hPlay')
        elif key=='arch.revelation':
            assert f.locator('#fraise').count()==1 and f.locator('.chute').count()==2
        elif key=='arch.traversee':
            assert f.locator('#butin').count()==1 and not f.is_visible('#hPlay')
        elif key=='arch.equipage':
            assert f.locator('#capitaine #casquette').count()==1 and not f.is_visible('#hPlay')
        elif key=='arch.envol':
            assert f.is_visible('.hIsland') and not f.is_visible('#hPlay')
        elif key=='arch.depart':
            assert f.is_visible('#hPlay') and not f.locator('#hLab,#hSurprises').count()
        elif key=='arch.camera':
            assert f.is_visible('.hIsland') and f.locator('[data-plane]').count()==3
        elif key.startswith('ile.'):
            assert f.is_visible('#home')
        assert not errors,errors
    assert p.evaluate("localStorage.getItem('tquelgenre.swipe.labo.prefs.v1')")=='témoin'
    print(len(cases),'lectures OK')
    browser.close()
