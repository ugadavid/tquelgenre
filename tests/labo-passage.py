from playwright.sync_api import sync_playwright
from pathlib import Path
import base64, os
site='https://labo.test/swipe/labo/'
pixel='https://passage.skys.fr/p.php?p=3af6be365cd84b6f26757f943b78a5f3'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(viewport=dict(width=390,height=844),reduced_motion='reduce')
 c.add_cookies([dict(name='test',value='mock',url=pixel,secure=True,sameSite='None')])
 p=c.new_page();p.set_default_timeout(4500);p.set_default_navigation_timeout(30000)
 errors=[];hits=[];html=(Path(__file__).resolve().parents[1]/'swipe/labo/index.html').read_text(encoding='utf-8')
 assert html.count('passage.skys.fr')==1
 start=html.index('<template id="gustave">')
 source=html[:start]+html[html.index('</script>',start)+9:]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def mock(route):
  req=route.request
  if req.url.startswith((site+'assets/',site+'style-',site+'js/')):
   return route.fulfill(path=Path(__file__).resolve().parents[1]/'swipe/labo'/req.url[len(site):].split('?')[0])
  if req.url.startswith(site):return route.fulfill(content_type='text/html',body=source)
  if req.url==pixel:
   hits.append((req.method,req.all_headers(),req.post_data))
   if len(hits)==2:return route.abort()
   return route.fulfill(content_type='image/gif',headers={'set-cookie':'bad=1; SameSite=None; Secure'},body=base64.b64decode('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='))
  route.abort()
 c.route('**/*',mock)
 def shot():
  p.wait_for_timeout(450);return p.screenshot(animations='disabled')
 p.goto(site);orig=shot();assert not hits
 source=html;p.reload();assert orig==shot();assert len(hits)==1
 def click(id):
  p.click('#'+id);p.wait_for_timeout(200)
 click('hPlay');click('wSkip');p.wait_for_timeout(450);p.keyboard.press('ArrowRight');p.wait_for_timeout(1400)
 click('homeLogo');assert '2 sur 16' in p.inner_text('#hSub')
 for x,y in [('Settings','resume'),('Help','guideBack'),('Album','bookClose'),('Lab','endTrial'),('Surprises','endTrial'),('Meet','wSkip')]:
  click('h'+x);click(y)
 p.evaluate("location.hash='accueil'");p.wait_for_timeout(300);assert len(hits)==1
 p.reload();p.wait_for_timeout(500);assert len(hits)==2;click('hPlay');assert not p.is_visible('#home')
 for n,h in enumerate(['bienvenue','absence','surprises','complices','accueil'],3):
  p.goto(site+'?v=0.1.1.91&test='+str(n)+'#'+h);p.wait_for_timeout(350);assert len(hits)==n
 assert all(m=='GET' and not body and not any(k in headers for k in ['referer','cookie','origin']) for m,headers,body in hits),hits
 assert not any(k['name']=='bad' for k in c.cookies())
 assert not errors,errors
 print('OK 7 loads, 7 GETs, no internal hits, no cookies/referrer, identical home, failure isolated')
