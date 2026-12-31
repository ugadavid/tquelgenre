from playwright.sync_api import sync_playwright
from pathlib import Path
import json
base=Path(__file__).resolve().parents[1]/'ftp/tqgirl'
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True)
 p=b.new_page()
 p.set_default_timeout(2500)
 p.on('pageerror',lambda e: print('ERROR',e))
 d={k:[] for k in 'groups books selection steps proposals nodes edges labels tags uses cards needs examples excluded rules'.split()}
 d['senses']=[dict(id=37,forme='siphon',accepte_m=1),dict(id=38,forme='après-midi',accepte_m=1,accepte_f=1)]
 def serve(r):
  f=base/r.request.url.split('?')[0].split('test/')[1]
  if f.suffix=='.php':r.fulfill(json=dict(data=d,images={},library=[],extra={},revision='xyz'))
  elif f.is_file():r.fulfill(path=f)
  else:r.fulfill(status=404)
 p.route('**/*',serve)
 p.goto('https://test/admin/039/index.html#sense/37')
 p.wait_for_function('typeof work38==="function" && !!D')
 p.evaluate('work38(false)')
 assert 'un siphon' in p.inner_text('#atelier')
 assert p.locator('#store38 option').count()==3
 p.evaluate('choose38(38)')
 assert 'un après-midi, une après-midi' in p.inner_text('#atelier')
 p.evaluate('work38(true)')
 assert 'Importer une image' in p.inner_text('#atelier')
 p.evaluate('help38a()')
 assert 'Présentation' in p.inner_text('#guide')
 b.close()
 print('OK')
