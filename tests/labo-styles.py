"""Comparer le rendu avec l’index de référence fourni en argument."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from serve_labo import folder, serve_labo

# Avec la référence 120, les commandes ont changé. Comparer les personnages seuls.
stage = sys.argv[2:] == ['--scenes']
def pose(html,scene,w,h,ms):
    p=browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce' if scene=='accueil' else 'no-preference')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:serve_labo(r,html) if r.request.url.startswith('https://labo.test/') else r.abort())
    p.add_init_script('let seed8=1; Math.random=()=> (seed8=seed8*16807%2147483647)/2147483647')
    section={'row':'surprises','sulk':'complices','accueil':'accueil'}.get(scene,'hesitation')
    p.clock.install(time=1704283200)
    p.clock.pause_at(1704283201)
    p.goto('https://labo.test/#'+section)
    rules=[] if stage else p.evaluate('Array.from(document.styleSheets).flatMap(s=>Array.from(s.cssRules,r=>r.cssText))')
    p.evaluate('document.fonts.ready')
    arms=p.evaluate("""([scene,ms])=>{
      const queue=[];
      let now=performance.now();
      Object.defineProperty(performance,'now',{value:()=>now});
      window.requestAnimationFrame=f=>queue.push(f);
      window.setTimeout=()=>0;
      const seek=t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t});
      if(scene==='card'||scene==='hug'){
        document.querySelectorAll('#islandChoices button')[scene==='card'?2:18].click();
        seek(scene==='card'?3350:2300);
        document.querySelector('#catch101').click();
      }else if(scene!=='accueil'){
        setOptions({palette:'minuit',outfit:'classic',decor:false});
        // Aligner le flottement avant que le décor ne mesure les épaules.
        seek(0);
        document.querySelector('[data-scene="'+scene+'"]').click();
        now+=ms;queue.splice(0).forEach(f=>f(now));
      }
      seek(ms);
      return friends.map(({toy,front,back})=>[toy.querySelector('.skin').style.clipPath,
        getComputedStyle(front).opacity,getComputedStyle(back).opacity,
        [...toy.querySelectorAll('.foldArms')].filter(a=>getComputedStyle(a).display!='none'&&+getComputedStyle(a).opacity>0).length])
    }""",[scene,ms])
    if scene in ('row','sulk'):
        hidden=[a for a in arms if 'sulkBody' in a[0] and a[1:3]==['0','0']]
        assert len(hidden)==(2 if scene=='row' else 1),(scene,arms,errors)
        if scene=='sulk':assert hidden[0][3]==1
    if scene=='hug':
        for name in ['bag120','stamp120','cancel120']:assert p.is_visible('#'+name)
    if scene=='card':assert p.is_visible('#home[data-caught=card] #hDemo')
    p.evaluate('document.fonts.ready')
    p.wait_for_timeout(250)
    if stage:
        box=p.locator('#field').bounding_box() if scene in ('row','sulk') else dict(x=0,y=h*.2,width=w,height=h*.5)
        assert box
        shot=p.screenshot(clip=box)
    else:
        shot=p.screenshot()
    assert not errors,errors
    p.close()
    return rules,shot

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for scene,ms in [('sulk',1000),('row',2500),('card',800),('hug',1080),('accueil',0)]:
        if stage and scene=="accueil": continue
        for w,h in [(390,844),(844,390)]:
            new=pose((folder/'index.html').read_text(),scene,w,h,ms)
            if len(sys.argv)>1:
                old=pose(Path(sys.argv[1]).read_text(),scene,w,h,ms)
                if not stage: assert old[0]==new[0],(scene,'cascade')
                assert old[1]==new[1],(scene,w,'pixels')
            print(scene,w,ms,len(new[0]),flush=True)
    browser.close()
