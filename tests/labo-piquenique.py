"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching pique-nique settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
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
    def pull(t):
        seek(t)
        return p.evaluate("""()=>{
            const point=(id,x,y)=>new DOMPoint(x,y).matrixTransform(document.querySelector(id).getScreenCTM());
            const corner=point('#cloth86',190,30), jaw=point('#guest86',21,3);
            if(Math.hypot(corner.x-jaw.x,corner.y-jaw.y)>1)throw Error('Nappe lâchée');
            return corner.x;
        }""")
    p.goto(url+'#hesitation')
    p.locator('#islandChoices button').nth(8).click()
    for t in [300,3300,5900,10100]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=picnic]'), (t,errors)
        assert pull(410)<pull(540)>pull(636)<pull(756)<pull(920)
        assert not p.is_visible('#lastBerry86')
        assert p.is_visible('#spin110')
        seek(1190)
        assert p.locator('#cloth86').bounding_box()['x'] > p.locator('#hLunch').bounding_box()['x']+p.locator('#hLunch').bounding_box()['width']
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'lunch()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.lunching')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#hLunch'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#hLunch')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#hLunch')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.lunching')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#hLunch',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#hLunch')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de pique-nique, double clic, bienvenue, reprise clavier, pixel')
