"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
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
    p.locator('#islandChoices button').nth(2).click()
    for t in [200,1350,3350,4400]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=card]'), (t,errors)
        seek(380)
        card=p.locator('#hDemo')
        bulle=p.locator('#hBulle')
        assert card.bounding_box()['y'] < bulle.bounding_box()['y']
        assert p.locator('#look101').evaluate('e=>new DOMMatrix(getComputedStyle(e).transform).f < -4')
        for t in (672,800,1170):
            seek(t)
            assert card.evaluate("""e=>{
                const b=document.querySelector('#hBulle'),r=b.getBoundingClientRect();
                const c=e.getBoundingClientRect(),x=r.x+r.width*.47,y=r.y+r.height*.46;
                return +getComputedStyle(e).zIndex>+getComputedStyle(b).zIndex &&
                  c.left<x && c.right>x && c.top<y && c.bottom>y
            }""")
            if t==800:
                assert p.is_visible('#poc101')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'peek()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.peeking')
    seek(850)
    p.dblclick('#hPlay')
    assert p.is_visible('#home[data-caught=card]'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#poc101')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#poc101')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.peeking')
    seek(2900)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#home[data-caught=card]',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#poc101')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de la scène La carte mystère, double clic, bienvenue, reprise clavier, pixel')
