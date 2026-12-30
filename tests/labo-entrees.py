"""Contrôle hors ligne des entrées du Labo. Nécessite Playwright et Chromium."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = (root/'swipe/labo/index.html').as_uri()
catalogue = json.loads((root/'docs/atelier/inventaire.json').read_text(encoding='utf-8'))
groups = {
    'accueil':'#home[open]', 'bienvenue':'#welcome[open]', 'aide':'#guide[open]',
    'tenues':'#prefs[open] #tenuesTab[aria-selected=true]',
    'sons declencheur soucoupe chiffon':'#prefs[open] #tonesTab[aria-selected=true]',
    'labo':'#prefs[open] #labTab[aria-selected=true]',
    'cartes':'#stockTab[aria-selected=true]', 'polices':'#typeTab[aria-selected=true]',
    'complices vitre bascule surprises':'#friendsTab[aria-selected=true]',
    'surprise sans-faute':'#partyTab[aria-selected=true]',
    'hesitation':'#islandList[open]', 'absence':'#absenceBook[open]',
    'album rares secretes legendaires mythique':'#book[open]',
}
routes = {'#'+key:target for keys,target in groups.items() for key in keys.split()}
assert sorted(routes)==catalogue['fragments']
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':390,'height':844})
    errors, hits = [], []
    def intercept(route):
        hits.append(route.request.url)
        route.abort()
    p.route('https://passage.skys.fr/**', intercept)
    p.on('pageerror', lambda e: errors.append(str(e)))
    for i,(fragment,target) in enumerate(routes.items(),1):
        p.goto(f'{url}?test={i}{fragment}')
        p.wait_for_selector(target, state='visible', timeout=5000)
        if fragment=='#hesitation':
            assert p.locator('#islandChoices button').count()==19
        assert not errors, (fragment,errors)
    assert len(hits)==len(routes), hits
    print(f'OK {len(routes)} entrées, {len(hits)} requêtes interceptées')
    browser.close()
