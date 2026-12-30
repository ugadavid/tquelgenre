"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching panneau settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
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
    def unfolded(selector):
        return p.locator(selector).evaluate('e=>{const m=e.getScreenCTM();return Math.abs(m.a*m.d-m.b*m.c)>0.00001}')
    p.goto(url+'#hesitation')
    p.locator('#islandChoices button').nth(7).click()
    for t in [300,3300,5100,8100]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=ready]'), (t,errors)
        seek(110)
        assert unfolded('#hBoard') and not unfolded('#ready109')
        seek(520)
        assert unfolded('#ready109') and not unfolded('#hBoard')
        assert p.locator('#deadpan109').evaluate('e=>getComputedStyle(e).opacity')=='0'
        seek(1080)
        assert p.locator('#ready109 text').text_content()=='PRÊTS !'
        assert p.locator('#ready109').evaluate('e=>{const m=e.getScreenCTM();return m.a<0&&m.d<0&&m.a*m.d-m.b*m.c>0}')
        assert p.locator('#deadpan109').evaluate('e=>getComputedStyle(e).opacity')=='1'
        assert p.is_visible('#brows95')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'signal()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.signaling')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#hNotice'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#hNotice')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#hNotice')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.signaling')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#hNotice',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#hNotice')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de panneau, double clic, bienvenue, reprise clavier, pixel')
