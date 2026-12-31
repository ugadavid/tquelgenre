"""Actualise les vignettes et les données du lecteur après un rendu complet."""
from pathlib import Path
import ast,json,os,subprocess
root=Path(__file__).resolve().parent
source=Path(os.environ.get('OUTPUT',root))
atelier=(root.parent/'atelier.html').read_text(encoding='utf-8')
films=ast.literal_eval('['+atelier.split('const films=[')[1].split('\n]\nconst srcCanvas')[0]+']')
assert len(films)==11
def run(*args):
 return subprocess.check_output(args)
for idx,film in enumerate(films):
 slug,title,poster,marks=film
 prefix='TQG-SOC-005-'+slug if idx else 'TQG-SOC-004-La-fraise'
 versions=[]
 for ratio,w,h in [('16x9',1920,1080),('9x16',1080,1920),('1x1',1080,1080),('4x5',1080,1350)]:
  name=prefix+'-'+ratio+'.mp4'
  video=source/name
  if not idx and not video.exists():
   pieces=sorted(root.glob(name+'.??'))
   assert pieces
   versions.append([ratio,w,h,len(pieces),sum(p.stat().st_size for p in pieces)])
   continue
  v,a=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',video))['streams']
  frames=1800 if idx==10 else 990 if idx==9 else 888
  assert (v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']),v['codec_name'],a['codec_name'])==(w,h,'30/1',frames,'h264','aac')
  assert abs(float(a['duration'])-frames/30)<.05
  if ratio=='16x9':
   run('ffmpeg','-v','error','-y','-ss',str(poster),'-i',video,'-vf','scale=272:153','-frames:v','1','-q:v','3',root/(slug+'.jpg'))
  data=video.read_bytes()
  parts=range(0,len(data),3000000)
  for n,start in enumerate(parts):
   (root/(name+f'.{n:02d}')).write_bytes(data[start:start+3000000])
  versions.append([ratio,w,h,len(parts),len(data)])
 film[2]=prefix
 film.append(versions)
page=root/'index.html'
html=page.read_text(encoding='utf-8')
start=html.index('const local=false,films=')+len('const local=false,films=')
end=html.index('\nconst get=',start)
page.write_text(html[:start]+json.dumps(films,ensure_ascii=False,separators=(',',':'))+html[end:],encoding='utf-8')
