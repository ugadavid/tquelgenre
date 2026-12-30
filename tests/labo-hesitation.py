"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching camping settling counting insisting bouncing pushing shining spotlight typo transfer'.split()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':390,'height':844})
    p.set_default_timeout(4000)
    p.set_default_navigation_timeout(30000)
    hits, errors = [], []
    def block(route):
        hits.append(route.request.url)
        route.abort()
    p.route('https://passage.skys.fr/**', block)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(url + '#hesitation')
    buttons = p.locator('#islandChoices button')
    assert buttons.count() == 19
    for i, scene in enumerate(scenes):
        buttons.nth(i).click()
        assert p.is_visible('#home.'+scene), scene
        p.click('#again99')
        assert p.is_visible('#home.'+scene)
        p.click('#next99')
        assert p.is_visible('#home.'+scenes[(i+1)%19])
        p.click('#prev99')
        assert p.is_visible('#home.'+scene)
        p.click('#back99')
        assert p.is_visible('#islandList') and not p.is_visible('#home')
    assert len(hits)==1
    buttons.last.click()
    p.keyboard.press('ArrowRight')
    assert p.is_visible('#home.asking')
    p.keyboard.press('ArrowLeft')
    p.click('#hPlay')
    assert p.is_visible('#home.transfer')
    p.keyboard.press('Escape')
    p.click('#leaveList')
    assert p.is_visible('#islandScenes')
    p.goto(url+'?test=legacy#accueil')
    p.click('#hPlay')
    if p.is_visible('#welcome'):
        p.click('#wSkip')
    p.wait_for_timeout(600)
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1450)
    p.click('#homeLogo')
    before = p.inner_text('#hSub')
    assert '2 sur 16' in before, before
    assert not p.locator('#hLab,#hSurprises').count()
    p.click('#hSettings')
    p.click('#startTrial')
    p.click('#optionDone')
    p.click('#resume')
    assert p.inner_text('#hSub')==before
    assert p.inner_text('#hPlay')=='Reprendre'
    assert len(hits)==2 and not errors, (hits,errors)
    print('OK 19 scènes, replay, navigation, clavier, progression, pixel')
