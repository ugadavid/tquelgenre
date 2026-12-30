"""Recette HTTP locale, aucune requête vers le cockpit. Référence facultative en argument."""
import os, sys, threading, re
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
folder=root/'swipe/labo'
reference=Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else None
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kw):
        super().__init__(*args,directory=str(root),**kw)
    def log_message(self,*args): pass
    def end_headers(self):
        self.send_header('Cache-Control','public, max-age=600')
        self.send_header('Content-Security-Policy',"connect-src 'self'")
        super().end_headers()
    def do_GET(self):
        if self.path.startswith(('/reference/assets/','/reference/style-','/reference/js/')):
            self.path=self.path.replace('/reference/','/swipe/labo/',1)
        if self.path=='/reference/' and reference:
            self.send_response(200)
            self.send_header('Content-Type','text/html;charset=utf-8')
            self.send_header('Content-Length',str(len(reference)))
            self.end_headers()
            self.wfile.write(reference)
        else: super().do_GET()

with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(server.server_port)
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-proxy-server'])
    p=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    p.set_default_timeout(30000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    def home(path):
        p.goto(url+path+'#accueil')
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(400)
        print(path,p.evaluate("""()=>{let a=performance.getEntriesByType('resource').filter(r=>r.name.includes('/assets/'));
        return [performance.getEntriesByType('navigation')[0].transferSize,a.length,a.reduce((n,r)=>n+r.transferSize,0),performance.getEntriesByName('first-contentful-paint')[0]?.startTime]}"""),flush=True)
        return p.screenshot(animations='disabled')
    cold=home('/swipe/labo/')
    p.goto('about:blank')
    warm=home('/swipe/labo/')
    assert p.evaluate("performance.getEntriesByType('resource').filter(r=>r.name.includes('/assets/')).every(r=>!r.transferSize)")
    async_check="""async()=>{
      await Promise.all([...document.fonts].map(f=>f.load()));
      const result=[];
      async function inspect(b){
        const image=await createImageBitmap(b);
        if(b.type!=='image/png'||image.width!==1710||image.height!==1200)throw Error('PNG invalide');
        image.close();
        result.push(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()))).join('.'))
      }
      for(const suit of ['classic',...Object.keys(suits),...Object.keys(dayLooks)])
        await inspect(await souvenirPNG({suit,kind:suit==='classic'?'perfect':'surprise',palette:'bonbon'}));
      for(const {id} of rareSet)await inspect(await rarePrintPNG({kind:'rare',suit:id}));
      for(const {id} of secretSet)await inspect(await rarePrintPNG({kind:'secret',suit:id}));
      for(const {id} of goldSet)await inspect(await goldPNG(goldLook(id)));
      await inspect(await mythPNG());
      return [document.fonts.size,result]
    }"""
    fonts,prints=p.evaluate(async_check)
    print('Polices et PNG',fonts,len(prints),flush=True)
    assert fonts>=6 and len(prints)==29
    def cards():
        p.evaluate("document.querySelector('#home').close()")
        shots=[]
        for stock in ['paper','wood','metal']:
            p.evaluate("s=>{options.material=s;renderStock()}",stock)
            p.wait_for_timeout(300)
            shots.append(p.locator('#deck').screenshot(animations='disabled'))
        p.evaluate('''async()=>{
            ui.image=true;
            for(ui.idx=0;ui.idx<16;ui.idx++){
                draw();await document.querySelector('#art').decode()
            }
            ui.idx=0;draw();
        }''')
        return shots
    textures=cards()
    assert len(set(textures))==3
    p.evaluate("scrapbook.keep('play',{kind:'perfect',suit:'classic',palette:'bonbon',taken:new Date()})")
    p.reload()
    p.click('#hAlbum')
    p.wait_for_selector('.bookSlot.printed img',state='attached',timeout=8000)
    print('Album reconstitué')
    source=(folder/'index.html').read_text()+''.join(f.read_text() for f in [*folder.glob('style-*.css'),*folder.glob('js/*.js')])
    paths=re.findall(r'assets/(?:[a-z]+/)+[a-z0-9-]+\.(?:webp|ttf|woff)',source)
    assert len(set(paths))==len(paths)==105
    p.evaluate("""async paths=>{for(const path of paths.filter(x=>x.endsWith('.webp'))){
      const image=new Image();image.src=path;await image.decode()
    }}""",paths)
    p.goto(url+'/swipe/labo/?album#absence')
    p.click('#absenceAll')
    p.wait_for_function("document.querySelectorAll('#absenceGrid img').length===26")
    p.evaluate("Promise.all([...document.querySelectorAll('#absenceGrid img')].map(i=>i.decode()))")
    if reference:
        old=home('/reference/')
        print('Accueil identique',old==cold==warm,flush=True)
        assert old==cold==warm
        assert p.evaluate(async_check)==[fonts,prints]
        assert cards()==textures
        print('Textures et PNG identiques')
    assert not errors,errors
    print('OK')
    browser.close()
    server.shutdown()
