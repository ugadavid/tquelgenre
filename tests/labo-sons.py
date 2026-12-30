"""FRONT-007 · Contrôle Web Audio sans envoi au cockpit."""
import hashlib, json, os, struct, sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
folder=root/'swipe/labo'
register=json.loads((root/'docs/atelier/inventaire.json').read_bytes())
samples={a['source'].split()[-1][:-3]:a for a in register['ressources'] if a['type']=='audio/pcm'}
assert len(samples)==7
assert len(register['réglagesEtCollections']['soundNames'])==28
assert samples['poc']['sha256']=='437739036f081f6d12d7334853819b2240ebb8d1400a6fdc2b9b0f17cd9d5718'
if len(sys.argv)>1:
    old=json.loads(Path(sys.argv[1]).read_bytes())
    assert old['réglagesEtCollections']==register['réglagesEtCollections']
    assert [a['sha256'] for a in register['ressources']]==[a['sha256'] for a in old['ressources']]
base='https://labo.test/swipe/labo/index.html'
errors=[]
fault=None
def serve(route):
    url=urlsplit(route.request.url)
    if len(sys.argv)>2 and route.request.url.split('#')[0]==Path(sys.argv[2]).resolve().as_uri():return route.continue_()
    if url.hostname=='passage.skys.fr':return route.abort()
    if url.hostname!='labo.test':
        errors.append(url.hostname)
        return route.abort()
    if fault and url.path.endswith(samples['poc']['fichier']):
        return route.fulfill(status=503 if fault=='503' else 200,body=b'bad')
    route.fulfill(path=root/url.path.lstrip('/'))

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport={'width':430,'height':900})
    p.set_default_timeout(12000)
    p.route('**/*',serve)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.add_init_script("""{
      window.played=[];window.halts=0;
      const proto=AudioBufferSourceNode.prototype,start=proto.start,stop=proto.stop;
      proto.start=function(...args){
        played.push([this.buffer,...args]);return start.apply(this,args)
      };
      proto.stop=function(...args){halts++;return stop.apply(this,args)};
    }""")
    def ready():
        p.wait_for_function("Object.values(effectsPCM).every(s=>sampleBank.get(s)?.bytes)")
    def check(name):
        data=p.evaluate("""id=>{
            const b=sampleBank.get(id==='page'?pagePCM:effectsPCM[id]).buffer;
            if(!played.some(([buf])=>buf===b)||b.sampleRate!==24000||b.numberOfChannels!==1)throw Error(id);
            return Array.from(b.getChannelData(0),v=>v*32768)
        }""",name)
        pcm=struct.pack('<%dh'%len(data),*data)
        assert pcm==(folder/samples[name]['fichier']).read_bytes()
        assert hashlib.sha256(pcm).hexdigest()==samples[name]['sha256']
        print(name,len(data))
    p.goto(base+'#surprises')
    ready()
    p.click('[data-scene=concert]')
    p.wait_for_function("played.length>=3")
    for name in ['guitar','drums','poc']:check(name)
    assert p.evaluate('played[0][1]===played[1][1]')
    p.click('[data-scene=selfie]')
    p.wait_for_function("sampleBank.get(shutterPCM).buffer")
    check('shutter')
    p.click('[data-scene=concert]')
    p.wait_for_function('played.length>=6')
    p.evaluate('window.countBefore=halts;friendship.stop()')
    assert p.evaluate('halts>=countBefore+2')
    p.evaluate("setOptions({paperSound:true,pocLevel:37});testEffect('cloth');testEffect('saucer')")
    check('cloth');check('saucer')
    p.wait_for_function('sampleBank.get(pagePCM)?.bytes')
    p.evaluate('rustle(1);rustle(-1);stopPaper()')
    check('page')
    assert p.evaluate('played.slice(-2).every(a=>a[3]===.4)&&played.at(-2)[2]===0&&played.at(-1)[2]===.4&&!paperTake')
    p.evaluate("setOptions({sound:false});window.n=played.length;testEffect('poc');rustle()")
    p.wait_for_timeout(400)
    assert p.evaluate('n===played.length&&!output')
    p.reload()
    assert p.evaluate("options.pocLevel===37&&!options.sound&&sampleBank.size===0")
    p.evaluate("setOptions({sound:true})")
    ready()
    p.evaluate("testEffect('poc')")
    p.evaluate("audio.suspend()")
    p.click('[data-scene=concert]')
    p.wait_for_function("audio.state==='running'")
    for fault in ['503','short']:
        p.reload()
        p.wait_for_function("sampleBank.get(drumsPCM)?.bytes&&!sampleBank.has(pocPCM)")
        p.evaluate("testEffect('poc')")
        p.wait_for_function('!sampleBank.has(pocPCM)')
        assert p.evaluate("!played.length&&!document.querySelector('#audioNotice').hidden")
        fault=None
        p.evaluate("warmSamples()")
        ready()
        assert p.evaluate("!played.length")
        p.evaluate("testEffect('poc')")
        check('poc')
    p.goto(base+'?final#hesitation')
    ready()
    p.locator('#islandChoices button').nth(18).click()
    p.click('#catch101')
    p.wait_for_function("played.length===1")
    check('poc')
    if len(sys.argv)>2:
        p.goto(Path(sys.argv[2]).resolve().as_uri()+'#surprises')
        p.click('[data-scene=concert]')
        p.wait_for_function('played.length>=3')
        check('poc')
        assert p.evaluate("pocPCM[0].startsWith('data:audio/pcm;base64,')")
    p.goto('https://labo.test/swipe/atelier/index.html?v=007&scene=ile.transfer&mode=reaction#catalogue')
    p.wait_for_function('player.items[0]?.ready',timeout=30000)
    p.click('#sound')
    p.wait_for_function('player.items[0]?.ready',timeout=30000)
    f=p.frames[-1]
    f.wait_for_selector('#cancel120')
    assert f.evaluate("pocPCM[0].startsWith('data:audio/pcm;base64,') && sampleBank.get(pocPCM)?.bytes.byteLength===12000")
    p.click('#leave')
    assert not errors,errors
    print('OK')
    browser.close()
