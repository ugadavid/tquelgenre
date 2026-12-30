"""Export de La fraise depuis l'atelier. Python 3, Playwright Chromium et FFmpeg."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,subprocess,threading,asyncio
from playwright.async_api import async_playwright
os.chdir(Path(__file__).resolve().parents[2])
out=Path(os.environ.get('OUTPUT','cinema/exports')).resolve()
out.mkdir(parents=True,exist_ok=True)
pipes={}
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_POST(self):
  i=int(self.path[1:])
  data=self.rfile.read(int(self.headers['Content-Length']))
  pipes[i].stdin.write(data)
  self.send_response(204)
  self.end_headers()
async def main():
 server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
 threading.Thread(target=server.serve_forever,daemon=True).start()
 async with async_playwright() as pw:
  browser=await pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
  async def export(i):
   page=await browser.new_page()
   await page.goto(f'http://127.0.0.1:{server.server_port}/cinema/atelier.html')
   await page.wait_for_function('ok && index===0')
   ratio=await page.evaluate('i=>defs[i][0].replace(":","x")',i)
   dest=out/f'TQG-SOC-004-La-fraise-{ratio}.mp4'
   cmd='ffmpeg -v error -y -threads 1 -f image2pipe -framerate 30 -vcodec mjpeg -i - -i cinema/fraise.m4a -map 0:v -map 1:a -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -threads 2 -preset veryfast -crf 16 -g 60 -c:a copy -movflags +faststart'.split()
   pipes[i]=subprocess.Popen(cmd+[str(dest)],stdin=subprocess.PIPE)
   try:
    await page.evaluate("""async i=>{
     const [, ,w,h]=defs[i],cv=document.createElement('canvas')
     cv.width=w;cv.height=h;const context=cv.getContext('2d',{alpha:false})
     for(let frame=0;frame<888;frame++){
      c=context;t=frame/30;c.save();c.lineCap=c.lineJoin='round';compose(i,w,h);c.restore()
      const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.98))
      const res=await fetch('/'+i,{method:'POST',body:blob});if(!res.ok)throw Error(frame)
     }
    }""",i)
   finally:
    pipes[i].stdin.close()
    assert pipes[i].wait()==0
   print(dest,flush=True)
  await asyncio.gather(*(export(i) for i in range(4)))
  await browser.close()
 server.shutdown()
if __name__=='__main__':asyncio.run(main())
