"""Comparer au HTML original 120 passé en argument. Cache réel, HTTP local sans pixel."""
import base64, hashlib, json, os, re, sys, threading
from collections import Counter
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
ref = Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(ref).hexdigest() == '43b80ae55342e1ea8b7087f86081d292ac102f42c30c84dc3232299b3dba96c3'
old = ref.decode()
inv = json.loads((root/'docs/atelier/inventaire.json').read_text())
game = root/'swipe/labo'
assets = re.findall(r"(?:data:[\w+./-]+;base64,|const \w+PCM=')([A-Za-z0-9+/=]+)", old)
assert len(assets) == 112
assert Counter(hashlib.sha256(base64.b64decode(a)).hexdigest() for a in assets) == Counter(
    hashlib.sha256((game/a['fichier']).read_bytes()).hexdigest() for a in inv['ressources'])
js = '\n'.join(f.read_text() for f in sorted((game/'js').glob('*.js')))
for key in ['pairSceneList=', 'durations=', 'milestones=', 'scenes=', 'duration={hug:']:
    block = js.split('const '+key, 1)[1].split(';', 1)[0]
    assert 'const '+key+block in old, key
print('112 ressources et tables des scènes identiques')
rows = []
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kw):
        super().__init__(*args,directory=str(root/'swipe'),**kw)
    def log_message(self,*args): pass
    def end_headers(self):
        self.send_header('Cache-Control','public, max-age=600')
        self.send_header('Content-Security-Policy',"connect-src 'self'")
        super().end_headers()
    def do_GET(self):
        if self.path == '/reference/':
            rows.append(len(ref))
            self.send_response(200)
            self.send_header('Content-Type','text/html;charset=utf-8')
            self.send_header('Content-Length',str(len(ref)))
            self.end_headers()
            self.wfile.write(ref)
        elif self.path == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
        else:
            super().do_GET()
    def copyfile(self,source,outputfile):
        rows.append(os.fstat(source.fileno()).st_size)
        super().copyfile(source,outputfile)

with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(server.server_port)
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-proxy-server'])
    print(browser.version)
    errors=[]
    def page():
        p=browser.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce')
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m: print(m.text[:160]) if m.type=='error' and 'passage.skys.fr' not in m.text else None)
        p.on('response',lambda r: errors.append(r.url) if r.status>=400 or not r.url.startswith(url+'/') and r.url.startswith('http') else None)
        p.set_default_timeout(45000)
        return p
    def report(label):
        if not label.startswith('Mutation'):
            p.evaluate('document.fonts.ready')
            p.wait_for_load_state('networkidle')
        print(label,len(rows),sum(rows))
        rows.clear()
        assert not errors,errors[:2]
    for path in ['/reference/#accueil','/labo/?v=0.1.1.125#accueil','/atelier/?v=010#bureau']:
        p=page()
        if path.startswith('/atelier/'): p.emulate_media(reduced_motion='no-preference')
        for state in ['froid','chaud']:
            p.goto('about:blank')
            rows.clear()
            p.goto(url+path)
            studio=path.startswith('/atelier/')
            p.wait_for_selector('main > *' if studio else '#home[open]')
            report(path+' '+state)
            if studio:
                p.evaluate("()=>{openScene(byId('ile.transfer'),'reaction',2300);pause();player.pos=800}")
                p.wait_for_function('player.items[0]?.ready && !player.busy',timeout=45000)
                assert 'Aperçu sans score' in p.inner_text('#playStatus')
                report('Mutation '+state)
                p.click('#leave')
        p.close()
    p=page()
    p.goto(url+'/reference/#accueil')
    p.evaluate("""()=>{
        setOptions({palette:'minuit',material:'wood',wordSize:115,sound:false});
        absenceAlbum.record('row');
        scrapbook.keep('play',{kind:'perfect',suit:'classic',palette:'minuit',taken:new Date(1704283200000)});
        localStorage.setItem('tquelgenre.swipe.labo.bienvenue.v1','1')
    }""")
    snapshot=p.evaluate('({...localStorage})')
    p.goto(url+'/labo/#accueil')
    p.wait_for_selector('#home[open]')
    assert snapshot==p.evaluate('({...localStorage})')
    assert p.evaluate("options.material==='wood' && options.palette==='minuit' && !options.sound")
    p.keyboard.press('F1')
    p.wait_for_selector('#guide[open]')
    p.keyboard.press('Escape')
    p.wait_for_selector('#home[open]')
    p.click('#hAlbum')
    p.wait_for_selector('#book .bookSlot.printed img',state='attached')
    p.click('#absenceOpen')
    assert 'Dispute' in p.inner_text('#absenceName')
    p.click('#absenceClose')
    p.click('#bookClose')
    p.click('#hPlay')
    if p.is_visible('#wSkip'): p.click('#wSkip')
    p.wait_for_function("ui.idx===0 && ui.phase==='ready'")
    p.wait_for_timeout(650)
    for dx in [25,155]:
        b=p.locator('#card').bounding_box()
        x,y=b['x']+b['width']/2,b['y']+b['height']/2
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x+dx,y,steps=12)
        p.mouse.up()
        p.wait_for_timeout(650)
        assert p.evaluate('ui.idx')==int(dx>25)
    assert p.evaluate('ui.log.length===1 && ui.yes+ui.no===1')
    assert not errors,errors[:2]
    print('Réglages, deux albums, aide clavier, glissé court et réponse OK')
    browser.close()
