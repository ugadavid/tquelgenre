"""Parcours publics et démo, sans contact avec le compteur réel."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
game='https://test.local/swipe/labo/index.html'
studio='https://test.local/swipe/atelier/index.html'
key='tquelgenre.swipe.labo.'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport=dict(width=390,height=844))
    p.set_default_timeout(12000)
    p.set_default_navigation_timeout(40000)
    errors,hits=[],[]
    def serve(r):
        u=urlsplit(r.request.url)
        if u.hostname=='passage.skys.fr':
            hits.append(r.request)
            return r.fulfill(status=204)
        assert u.hostname=='test.local',u.hostname
        return r.fulfill(path=root/u.path.lstrip('/'))
    p.route('**/*',serve)
    p.on('pageerror',lambda e:errors.append(str(e)))
    def click(name):
        p.click('#'+name)
    p.goto(game)
    p.wait_for_selector('#home[open]')
    assert not p.locator('#hLab,#hSurprises,#tryRepairs,#tryBook,#duo,#openSkits,#partyTab,a[href*="atelier"]').count()
    click('hAlbum')
    assert not p.is_visible('#bookModes')
    click('absenceOpen')
    assert p.is_visible('#absenceEmpty') and not p.is_visible('#absenceReplay')
    click('absenceClose')
    click('bookClose')
    click('hSettings')
    assert p.is_visible('#defaults')
    click('labTab')
    assert p.inner_text('#labTab')=='Lumière'
    click('startTrial')
    assert not p.evaluate('ui.trial')
    for w,h in [(390,844),(320,640),(844,390),(1280,800)]:
        p.set_viewport_size(dict(width=w,height=h))
        for tab in ['flying','stock','type','gesture','buzz','friends']:
            click(tab+'Tab')
            assert p.is_visible('#'+tab+'Pane')
            assert p.evaluate("$('#playerOptions').scrollWidth <= $('#playerOptions').clientWidth+1"),(tab,w)
    assert p.is_visible('#celebrate')
    click('celebrate')
    assert p.get_attribute('#celebrate','aria-checked')=='false'
    click('celebrate')
    before=p.evaluate('options.companions')
    click('autoSkits')
    assert p.evaluate('options.companions')!=before
    click('autoSkits')
    click('stockTab')
    p.locator('#stocks input[value=wood]').click()
    assert p.evaluate('options.material')=='wood'
    click('optionDone')
    click('resume')
    click('hPlay')
    click('wSkip')
    p.wait_for_timeout(650)
    p.keyboard.press('ArrowRight')
    p.wait_for_function("ui.idx===1&&ui.phase==='ready'")
    click('homeLogo')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.evaluate("absenceAlbum.record('row')")
    click('hAlbum')
    click('absenceOpen')
    click('absenceAll')
    assert p.locator('#absenceGrid button').count()==1
    p.click('#absenceGrid button')
    click('absenceReplay')
    assert p.is_visible('#stopMemory') and p.evaluate("!ui.trial && field.dataset.scene==='row'")
    p.keyboard.press('ArrowRight')
    click('stopMemory')
    p.wait_for_selector('#absenceBook[open]')
    click('absenceReplay')
    p.wait_for_selector('#absenceBook[open]')
    click('absenceClose')
    click('bookClose')
    p.wait_for_selector('#home[open]')
    assert p.evaluate('ui.idx===1 && ui.log.length===1 && !app.inert')
    assert len(hits)==1 and 'referer' not in hits[0].all_headers()
    print('Jeu, réglages, reprise, album et relecture OK')
    snapshot=p.evaluate('JSON.stringify(localStorage)')
    p.goto(studio+'?v=010#laboratoire')
    assert p.locator('#game').get_attribute('href').endswith('?v=0.1.1.125#accueil')
    p.wait_for_selector('main a[href*="demo=1"]')
    p.goto(game+'?demo=1#labo')
    assert p.is_visible('#tryRepairs') and p.evaluate("options.material!=='wood'")
    click('startTrial')
    assert p.evaluate('ui.trial')
    p.evaluate("setOptions({material:'metal'});absenceAlbum.record('cinema')")
    p.goto(game+'?v=0.1.1.125&demo=1#absence')
    click('absenceAll')
    assert p.locator('#absenceGrid button').count()==26
    assert len(hits)==1 and p.evaluate('JSON.stringify(localStorage)')==snapshot
    p.goto(game+'#accueil')
    assert p.evaluate("options.material==='wood' && !ui.trial")
    assert len(hits)==2 and not errors,(len(hits),errors)
    print('Atelier et démo isolés, deux chargements du Jeu, deux mesures')
    browser.close()
