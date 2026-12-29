"""Contrôle du tirage et des pauses avec une horloge virtuelle Playwright."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
names = 'asking waving peeking yawning climbing fishing vacation signaling lunching camping settling counting insisting bouncing pushing shining spotlight typo transfer'.split()
lengths = [3800,4800,4800,6000,8200,9000,10000,9000,11000,14000,14000,14000,7400,11400,9400,10800,9800,11800,16000]
duration = dict(zip(names, lengths))
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':390,'height':844})
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('https://passage.skys.fr/**', lambda route: route.abort())
    p.clock.install(time='2026-01-01T10:00:00Z')
    p.clock.pause_at('2026-01-01T10:00:10Z')
    def current():
        return p.evaluate("document.querySelector('#home').className.split(' ').filter(x=>x!=='alive').join(' ')")
    orders = set()
    for cycle in range(5):
        p.goto(url + '?test='+str(cycle) + '#accueil')
        if cycle == 0:
            p.clock.fast_forward(100)
            p.keyboard.press('Shift')
        order = []
        for delay in [5000, *range(5000,23000,1000)]:
            p.clock.fast_forward(delay-1)
            assert not current(), (order, current())
            p.clock.fast_forward(1)
            scene = current()
            assert scene in duration and scene not in order, (cycle, order, scene, errors)
            order.append(scene)
            p.clock.fast_forward(duration[scene])
            assert not current()
        assert order[-1]=='transfer'
        p.clock.fast_forward(60000)
        assert not current()
        orders.add(tuple(order))
    assert len(orders)>1
    p.emulate_media(reduced_motion='reduce')
    p.goto(url+'#accueil')
    p.clock.fast_forward(30000)
    assert not current() and not errors, errors
    print(len(orders),'ordres distincts, 19 scènes, pauses de 5 à 22 s, mutation finale')
