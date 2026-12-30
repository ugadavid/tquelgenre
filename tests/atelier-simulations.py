"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=005'
errors = []
def serve(route):
    req = urlsplit(route.request.url)
    if req.hostname != 'atelier.test':
        errors.append(req.hostname)
        return route.abort()
    route.fulfill(path=root/req.path.lstrip('/'))

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_context().new_page()
    p.route('**/*', serve)
    p.on("console",lambda m: print(m.text[:180],flush=True) if m.type=="error" else None)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(20000)
    # Deux onglets de même origine, sans trafic réel.
    game=p.context.new_page()
    pixels=[]
    def intercept(route):
        if route.request.url.startswith('https://passage.skys.fr/'):
            pixels.append(route.request.url)
            return route.abort()
        serve(route)
    game.route('**/*',intercept)
    game.on('pageerror',lambda e: errors.append(str(e)))
    game.add_init_script("""{
        localStorage.setItem('tquelgenre.swipe.labo.bienvenue.v1','1');
        localStorage.setItem('tquelgenre.swipe.labo.absences.v1.nap','1735603200000');
        localStorage.setItem('tquelgenre.swipe.labo.prefs.v1',JSON.stringify({palette:'lagon',sound:false,companions:false}));
    }""")
    game.goto('https://atelier.test/swipe/labo/index.html#accueil')
    game.click('#hPlay')
    for i,direction in enumerate(['ArrowRight','ArrowLeft'],1):
        game.keyboard.press(direction)
        game.wait_for_function('n=>ui.idx===n && ui.phase==="ready"',arg=i)
    def state():
        return game.evaluate("""()=>({score:[ui.yes,ui.no],idx:ui.idx,log:ui.log,
          words:ui.items.map(x=>x.word),options,album:document.querySelector('#absenceOpen small').textContent,
          store:Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('tquelgenre.swipe.labo.')))})""")
    before=state()
    assert before['idx']==2 and before['options']['palette']=='lagon' and before['album'].startswith('1 /')
    p.goto(url+'#simulations')
    def report(expected):
        p.wait_for_function("document.querySelector('#report')?.innerText!=='Préparation de la copie…' && document.querySelector('#report')?.innerText")
        result=p.inner_text('#report')
        print(result,flush=True)
        assert expected in result and not errors,(result,errors)
        assert len(p.frames)==2
        f=p.frames[1]
        assert f.evaluate('!options.sound && !ui.idx && !ui.log.length')
        assert f.evaluate("(()=>{try{localStorage.length;return false}catch{return true}})()")
        return f
    def select(name,value,expected):
        p.select_option('[name='+name+']',value)
        return report(expected)
    report('Première carte')
    p.click('#christmas')
    assert report('Noël · Nuit').locator('#app').get_attribute('data-suit')=='noel'
    p.click('#nap')
    assert report('En pyjama').locator('#app').get_attribute('data-suit')=='night'
    select('palette','sorbet','En pyjama')
    select('kind','away','5 s')
    assert not select('away','3','sans surprise').locator('#field').get_attribute('data-scene')
    assert select('away','7200','7200 s').locator('#field').get_attribute('data-scene')=='missed'
    p.uncheck('[name=companions]')
    report('désactivées')
    assert select('kind','absence','Cinéma').locator('#field').get_attribute('data-scene')=='cinema'
    select('kind','party','Petit saut')
    select('party','perfect','Fiesta')
    assert select('kind','carry','Souvenir').locator('#trail107').count()==1
    assert select('kind','fault','404').is_visible('#repairs')
    for code in ('500','503','504'):
        assert select('fault',code,code).locator('#repairs').get_attribute('data-fault')==code
    select('kind','storage','refusée')
    p.click('#clearScene')
    assert report('Première carte').evaluate("options.palette==='sorbet'")
    p.click('#clearLook')
    assert report('Première carte').evaluate("options.palette==='bonbon'")
    p.emulate_media(reduced_motion='reduce')
    p.wait_for_selector('[name=quiet]:disabled')
    assert select('kind','party','aperçu fixe').evaluate("options.mascots==='still'&&!celebration")
    p.set_viewport_size(dict(width=320,height=640))
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    p.click('.simLayout .seeSim')
    report('aperçu fixe')
    p.click('main [href="#bureau"]')
    p.wait_for_selector('#sample',state='detached')
    assert len(p.frames)==1 and len(pixels)==1 and not errors,(pixels,errors)
    assert state()==before
    print('Série, préférences, album et historique intacts')
