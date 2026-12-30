"""Parcours du lecteur, sans requête distante."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page()
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path=root/r.request.url.split('film.test/')[1]))
    p.goto('https://film.test/cinema/'+os.getenv('SPOT','fraise')+'.html')
    p.evaluate('ready')
    p.click('button')
    p.wait_for_function('sound.currentTime>.2',timeout=9000)
    p.keyboard.press('Space')
    assert p.evaluate('sound.paused')
    p.click('button')
    p.wait_for_function('sound.ended',timeout=60000)
    assert 'Revoir' in p.inner_text('button')
    assert not errors,errors
    browser.close()
