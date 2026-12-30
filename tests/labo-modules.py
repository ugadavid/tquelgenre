"""Contrôle du cycle de vie, hors réseau, dans le vrai Labo."""
import os
from playwright.sync_api import sync_playwright
from serve_labo import folder, serve_labo

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport=dict(width=390,height=844))
    html=(folder/'index.html').read_text()
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('console',lambda m: errors.append(m.text) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
    p.route('**/*',lambda r:serve_labo(r,html) if r.request.url.startswith('https://labo.test/') else r.fulfill(status=204))
    p.goto('https://labo.test/#surprises')
    p.evaluate('document.fonts.ready')
    print(p.evaluate("""()=>{
      const check=(ok,message)=>{if(!ok)throw Error(message)};
      const acts=Array.from({length:19},(_,i)=>[i,()=>i]);
      const order=islandOrder(acts,acts[18][1],()=>0);
      check(order.at(-1)()===18&&new Set(order).size===19&&acts.every(([i,f])=>f()===i),'finale');
      const choices=['missed','row','disco'];
      check(returnChoice(choices,7200000,'row')==='missed'&&
        returnChoice(choices,5000,'row')==='disco','absence');
      const buttons=[...document.querySelectorAll('#skitGrid button[data-scene]')];
      check(buttons.length===35,'catalogue');
      const state=()=>JSON.stringify([ui.idx,ui.yes,ui.no,ui.log,ui.items]);
      const initial=state();
      friendship.stop();
      const frames=new Map(),timers=new Set(),listeners=new Set();
      let serial=0,now=performance.now();
      Object.defineProperty(performance,'now',{value:()=>now});
      window.requestAnimationFrame=f=>{frames.set(++serial,f);return serial};
      window.cancelAnimationFrame=n=>frames.delete(n);
      const schedule=window.setTimeout,clear=window.clearTimeout;
      window.setTimeout=(f,d,...args)=>{const n=schedule(f,d,...args);timers.add(n);return n};
      window.clearTimeout=n=>{timers.delete(n);clear(n)};
      const events=EventTarget.prototype,add=events.addEventListener,remove=events.removeEventListener;
      events.addEventListener=function(k,f,o){listeners.add(f);return add.call(this,k,f,o)};
      events.removeEventListener=function(k,f,o){listeners.delete(f);return remove.call(this,k,f,o)};
      const count=()=>field.querySelectorAll('*').length;
      const base=count();
      for(const b of buttons)for(const ms of [125,650]){
        const id=b.dataset.scene;
        b.click();
        check(field.dataset.scene===id,'démarrage '+id);
        now+=ms;
        for(const [n,f] of [...frames])if(frames.delete(n))f(now);
        friendship.stop();friendship.stop();
        check(!field.dataset.scene&&b.getAttribute('aria-pressed')==='false','arrêt '+id);
        check(!field.querySelector('.skit,.inDuet,.returnProp')&&count()===base,'décor '+id);
        check(!frames.size&&!timers.size&&!listeners.size,
          id+' images '+frames.size+' délais '+timers.size+' écouteurs '+listeners.size);
        check(initial===state(),'série '+id)
      }
      return buttons.length*2+' interruptions et série intacte'
    }"""))
    p.goto('https://labo.test/?island#hesitation')
    print(p.evaluate("""()=>{
      const buttons=[...document.querySelectorAll('#islandChoices button')];
      const home=$('#home'),timers=new Set(),schedule=window.setTimeout,clear=window.clearTimeout;
      window.setTimeout=(f,d,...args)=>{const n=schedule(f,d,...args);timers.add(n);return n};
      window.clearTimeout=n=>{timers.delete(n);clear(n)};
      const kinds=new Set();
      for(const b of buttons){
        b.click();
        for(const t of [320,1800,7000,8600]){
          home.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t});
          $('#catch101').click();
          if(!home.dataset.caught)throw Error('Réaction '+b.textContent);
          kinds.add(home.dataset.caught);
          $('#again99').click();
          if(home.dataset.caught)throw Error('Relecture '+b.textContent)
        }
        $('#back99').click();
        if(home.open||document.activeElement!==b||timers.size||ui.log.length||ui.idx)
          throw Error('Retour '+b.textContent+' délais '+timers.size)
      }
      if(buttons.length!==19||kinds.size!==22)throw Error([...kinds].join(','));
      return kinds.size+' variantes et '+buttons.length+' retours'
    }"""))
    assert not errors,errors
    browser.close()
