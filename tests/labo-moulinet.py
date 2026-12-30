"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching moulinet settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':390,'height':844})
    p.set_default_timeout(4000)
    hits, errors = [], []
    def block(route):
        hits.append(route.request.url)
        route.abort()
    p.route('https://passage.skys.fr/**', block)
    p.on('pageerror', lambda e: errors.append(str(e)))
    def seek(t):
        p.evaluate("""t=>document.querySelector('#home').getAnimations({subtree:true})
            .forEach(a=>{a.pause();a.currentTime=t})""", t)
    p.goto(url+'#hesitation')
    p.locator('#islandChoices button').nth(12).click()
    for t in [300,2900,6100,7200]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=wind]'), (t,errors)
        previous=0
        for ms in (300,410,540,680,820,920):
            seek(ms)
            drawn,gap,arm=p.evaluate("""()=>{
                const path=document.querySelector('#coil113 path');
                const length=path.getTotalLength()-parseFloat(getComputedStyle(path).strokeDashoffset);
                const end=path.getPointAtLength(length);
                const hand=document.querySelector('#grip113').getCTM();
                const tip=new DOMPoint(100,0).matrixTransform(document.querySelector('#reach113').getCTM());
                const pink=end.matrixTransform(path.getCTM());
                return [length,Math.hypot(pink.x-hand.e,pink.y-hand.f),Math.hypot(tip.x-hand.e,tip.y-hand.f)]
            }""")
            assert drawn>previous and gap<1 and arm<1,(ms,drawn,gap,arm)
            previous=drawn
        seek(1140)
        assert not p.is_visible('#coil113')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'insist()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.insisting')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#reel113'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#reel113')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#reel113')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.insisting')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#reel113',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#reel113')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de moulinet, double clic, bienvenue, reprise clavier, pixel')
