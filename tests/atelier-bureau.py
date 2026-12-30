"""FRONT-002 · Parcours isolés, sans requête vers le jeu ou le cockpit."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1]/'swipe/atelier/index.html').as_uri()
game = 'https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.120#accueil'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    context = browser.new_context()
    errors, network = [], []
    def block(route):
        route.fulfill(status=200,content_type='text/html',body='<title>Essai</title>')
    context.route('https://**', block)
    context.on('request',lambda r:network.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    p = context.new_page()
    p.set_default_timeout(4000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    for w,h in [(1920,1080),(1024,768),(390,844),(320,640),(568,320)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.goto(url)
        p.evaluate('document.fonts.ready')
        assert p.locator('nav a').count()==13
        assert p.locator('#game').get_attribute('href')==game
        assert p.evaluate('Array.from(document.images).every(i=>i.complete&&i.naturalWidth)')
        p.focus('.portrait')
        p.keyboard.press('Enter')
        assert p.is_visible('dialog[open]')
        assert p.locator('dialog img').evaluate('e=>e.naturalWidth')==1536
        p.keyboard.press('Escape')
        p.wait_for_selector('dialog', state='hidden')
        for idx in [*range(1,13),0]:
            if w<=930:
                p.click('#menu')
            target=p.locator('nav a').nth(idx)
            fragment=target.get_attribute('href')
            target.click()
            p.wait_for_selector(f'nav a[href="{fragment}"][aria-current]',state='attached')
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(w,fragment)
            if idx==1: assert p.locator('article').count()==19
            if idx==2: assert p.locator('article').count()==40
            if idx==12:
                p.check('#dense')
                p.click('#reset')
                assert not p.is_checked('#dense')
        p.click('.tiles a[href="#surprises"]')
        p.wait_for_selector('.tabs')
        assert p.locator('article').count()==26
        p.keyboard.press('/')
        assert p.evaluate('document.activeElement.type')=='search'
        for term,match in [('valise','La demande de mutation'),('chaussette','La pêche aux nuages'),('Coucou','Coucou !'),('miette','Directrice générale'),('etoile','La courte échelle')]:
            p.fill('input[type=search]',term)
            assert match in p.inner_text('.rows'),term
        p.fill('input[type=search]','aucunresultat!')
        assert p.is_visible('#clear') and not p.locator('article').count()
        p.keyboard.press('Escape')
        assert p.locator('article').count()==26
        assert p.evaluate('!localStorage.length && !sessionStorage.length')
        print('OK',w,h)
    assert not errors and not network,(errors,network)
    context.set_offline(True)
    with context.expect_page() as tab, context.expect_event('request',predicate=lambda r:r.is_navigation_request()) as opened:
        p.click('#game')
    assert tab.value!=p and opened.value.url==game.split('#')[0]
    assert len(network)==1 and network[0]==game.split('#')[0],network
    browser.close()
    print('OK jeu ouvert sur demande uniquement')
