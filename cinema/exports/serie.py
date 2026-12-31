"""Recomposition SOC-005. Python 3, Playwright Chromium, FFmpeg et FFprobe."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,subprocess as sp,threading,asyncio,tempfile,sys,json
os.chdir(Path(__file__).resolve().parents[2])
from playwright.async_api import async_playwright
out=Path(os.environ.get('OUTPUT','cinema/exports')).resolve()
out.mkdir(parents=True,exist_ok=True)
pipes={}
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_POST(self):
  stream=pipes[int(self.path[1:])].stdin
  data=self.rfile.read(int(self.headers['Content-Length']))
  stream.write(data)
  self.send_response(204)
  self.end_headers()
async def main():
 server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
 threading.Thread(target=server.serve_forever,daemon=True).start()
 with tempfile.TemporaryDirectory(dir='cinema') as temp:
  async with async_playwright() as pw:
   browser=await pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
   async def render(i):
    page=await browser.new_page()
    page.on('console',lambda msg:print(i,msg.text[:100],flush=True))
    await page.goto(f'http://127.0.0.1:{server.server_port}/cinema/atelier.html')
    await page.wait_for_function('ok')
    for n in selection:
     name,ratio=await page.evaluate('([n,i])=>[films[n][0],defs[i][0].replace(":","x")]',[n,i])
     dest=out/f'TQG-SOC-005-{name}-{ratio}.mp4'
     if dest.exists():continue
     audio=Path('cinema/'+name+'.m4a') if n<10 else Path(temp)/'film.mp4'
     cmd=['ffmpeg','-v','error','-y','-threads','1','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-','-i',str(audio)]
     cmd+='-map 0:v -map 1:a:0 -filter_threads 1 -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -threads 2 -preset veryfast -crf 18 -g 60 -c:a copy -movflags +faststart'.split()
     partial=dest.with_suffix('.tmp.mp4')
     pipes[i]=sp.Popen(cmd+[str(partial)],stdin=sp.PIPE)
     count=1800 if n==10 else 990 if n==9 else 888
     try:
      await page.evaluate("""async ([i,n,count,folder])=>{
       const [,,w,h]=defs[i],cv=document.createElement('canvas')
       cv.width=w;cv.height=h;const context=cv.getContext('2d',{alpha:false})
       let last=Promise.resolve(),batch=[]
       index=n
       for(let frame=0;frame<count;frame++){
        pos=t=frame/30;c=context;c.save();c.lineCap=c.lineJoin='round'
        if(n===10){
         if(frame<420||frame>=1500){
          const res=await fetch(folder+'/'+frame+'.jpg')
          const im=await createImageBitmap(await res.blob());srcCtx.drawImage(im,0,0,1280,720);im.close()
         }
         voyageCut(i,w,h)
        }else story[n].direct(c,pos,safe(i,w,h),i,w,h)
        c.restore()
        batch.push(await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)))
        if(batch.length===12||frame===count-1){
         await last
         last=fetch('/'+i,{method:'POST',body:new Blob(batch)}).then(r=>{if(!r.ok)throw Error(frame)})
         batch=[]
        }
        if(i===2&&frame%300===0)console.log(n,frame)
       }
       await last
      }""",[i,n,count,Path(temp).name])
     finally:
      pipes[i].stdin.close()
      assert pipes[i].wait()==0
     probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',partial]))
     assert int(probe['streams'][0]['nb_frames'])==count
     partial.replace(dest)
     print(dest,flush=True)
   if 10 in selection:
    movie=Path(temp)/'film.mp4'
    movie.write_bytes(b''.join(p.read_bytes() for p in sorted(Path('cinema/grand-voyage').glob('film.0?'))))
    sp.run(['ffmpeg','-loglevel','error','-i',movie,'-vf','select=lt(n\\,420)+gte(n\\,1500)','-fps_mode','passthrough','-frame_pts','1','-q:v','1',str(Path(temp)/'%d.jpg')],check=True)
    assert (Path(temp)/'1799.jpg').exists()
   await asyncio.gather(*(render(i) for i in range(4)))
   await browser.close()
 server.shutdown()
if __name__=='__main__':
 selection=list(map(int,sys.argv[1:])) or list(range(1,11))
 asyncio.run(main())
