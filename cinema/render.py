"""Rendu déterministe de l’animatique avec Chromium et FFmpeg."""
from pathlib import Path
import base64,os,subprocess,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page()
    p.on('pageerror',lambda e: print(e,flush=True))
    root=Path(__file__).resolve().parents[1]
    p.route('https://film.test/**',lambda r:r.fulfill(path=root/r.request.url.split('film.test/')[1]))
    p.goto('https://film.test/cinema/'+os.getenv('SPOT','fraise')+'.html')
    p.evaluate('ready')
    def frame(t):
        return base64.b64decode(p.evaluate("t=>{paint(t);return cv.toDataURL('image/jpeg',.965).split(',')[1]}",t))
    if len(sys.argv)>1:
        for i,t in enumerate(map(float,sys.argv[1:])):
            Path('/tmp/cine%02d.jpg'%i).write_bytes(frame(t))
    else:
        enc=subprocess.Popen('ffmpeg -loglevel error -y -f image2pipe -framerate 30 -vcodec mjpeg -i - -pix_fmt yuv420p -c:v libx264 -threads 4 -preset veryfast -crf 16 film.mp4'.replace('film.mp4',{'mutation':'mutation.mp4','sieste':'sieste.mp4','triche':'triche.mp4','cinema':'cinema.mp4','lecture':'lecture.mp4','concert':'concert.mp4','apres-midi':'apres-midi.mp4','canape':'canape.mp4','fourmi':'fourmi.mp4'}.get(os.getenv('SPOT'),'film.mp4')).split(),stdin=subprocess.PIPE)
        for i in range(990 if os.getenv('SPOT')=='mutation' else 888):enc.stdin.write(frame(i/30))
        enc.stdin.close()
        assert enc.wait()==0
    b.close()
