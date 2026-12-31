import zipfile,glob,collections,os
D={}
for p in glob.glob('upload/tqg*.zip'):
 z=zipfile.ZipFile(p)
 assert not z.testzip()
 for i in z.infolist():
  if not i.is_dir():
   assert i.filename not in D
   D[i.filename]=(z,i)
def read(n):return D[n][0].read(D[n][1])
import json, hashlib,html
from pathlib import Path
assert len(D)==468
def digest(n):return hashlib.sha256(read(n)).hexdigest()
catalogue=json.loads(read('tqg-prive/catalogue011.json'))
media=[n for n in D if n.startswith(('tqg-prive/images/','tqg-prive/voix/'))]
assert len(media)==156 and set(map(digest,media))==set(catalogue)
copies={'tqgirl/api/v1/'+n.split('/')[-1] for n in D if n.startswith('tqg-retraite/') and read(n)==read('tqgirl/api/v1/'+n.split('/')[-1])}
assert len(copies)==14
def group(n):
 a,b=n.split('/',1)
 if n in copies:return 3,'Copie exacte en retraite · vérifier les deux chemins FTP avant retrait'
 if a=='tqg-retraite':return 2,'Exemplaire de référence hors site public'
 if a=='tqg-prive':
  if n in media:return 0,'Empreinte SHA-256 vérifiée dans le catalogue 011'
  if '/' in b:return 0,'Stockage privé, miniatures, verrou ou journal'
  if b in '.htaccess config.php archives011.php catalogue011.json definitions35.json diagnostic011.php socle011.php modele35.php modele37.php modele38a.php stockage38a.php'.split():return 0,'Socle, configuration ou dépendance de 035, 039 et diagnostic'
  if b in ['inventaire.php','diagnostic.php','modele33.php','modele34.php','modele38.php']:return 1,'Conserver tant que les API 033, 034, 037 ou 038 restent en place'
  return 2,'Ancien module privé · déplacer après retrait des API correspondantes'
 if b.startswith('api/'):
  if b.split('/')[-1] in ['index.php','coulisses35.php','coulisses38a.php']:return 0,'API du diagnostic ou des Coulisses 035 et 039'
  return 1,'Vérifier clients, liens directs et journaux avant retrait'
 if b.startswith(('admin/035/','admin/039/','admin/diagnostic/')) or b.split('/')[-1] in ['index.html','OFL.txt','400Regular.woff','700Bold.woff'] and b.count('/')==1:return 0,'Interface active, accès racine, police ou licence'
 if b in ['admin/icons.png','admin/duo.webp'] or b.startswith(('admin/033/','admin/034/','admin/037/','admin/038/','admin/038a/')):return 1,'Ancienne interface ou ressource à confirmer sur le serveur'
 return 2,'Ancienne interface jusqu’à 028 · archiver hors du site'
labels=['Conserver','Examiner','Archiver','Doublon à retirer après vérification']
def size(v):return f'{v:,}'.replace(',',' ')
out="""<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Le Bazar · 012</title><style>body{background:#090e1f;color:#f5f6ff;font:16px/1.5 system-ui;max-width:1120px;margin:4vw auto;padding:16px}header{background:linear-gradient(115deg,#242051,#503471);padding:26px;border-radius:22px}h1{margin:0}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:20px 0}button,input{color:inherit;font:inherit;background:#182039;border:1px solid #404667;border-radius:12px;padding:12px;cursor:pointer;text-align:left}section button{border-left:2px solid var(--c)}b{display:block;color:var(--c);font-size:24px}button:hover,button[aria-pressed=true]{background:#343e64}article{display:grid;grid-template-columns:2fr 1fr 2fr;gap:14px;padding:12px;border-bottom:1px solid #26314a;border-left:2px solid var(--c);overflow-wrap:anywhere}code{color:var(--c)}small{color:#c6cce2}@media(max-width:680px){article{display:block}code,small{display:block}}</style><header>🦉 LE BAZAR　 /　 TQUEL GENRE　 ·　 012<h1>La forêt des Coulisses</h1>468 fichiers · 3 archives · 156 médias vérifiés</header><p>Instantané des ZIP du 31 décembre 2026. Vérifier les chemins sur OVH avant toute intervention. Les tailles en octets sont décompressées. Les catégories reflètent une analyse statique.</p><section>"""
colors=['#64e4be','#ffbb65','#a7b9ff','#ff8899']
rows=''
for i,label in enumerate(labels):
 names=sorted(n for n in D if group(n)[0]==i)
 total=sum(D[n][1].file_size for n in names)
 print(label,len(names),total,collections.Counter(n.split('/')[0] for n in names))
 out+=f'<button style="--c:{colors[i]}" onclick="filterRows({i})">{label}<b>{len(names)} fichiers</b>{size(total)} o</button>'
 for n in names:rows+=f'<article data-i="{i}" style="--c:{colors[i]}"><code>{html.escape(n)}</code><small>{size(D[n][1].file_size)} o</small><span>{group(n)[1]}</span></article>'
out+='''</section><button onclick="filterRows(-1);q.value='';filterRows(-1)">Tout afficher</button> <input id=q type=search placeholder="Chemin ou motif…" oninput="filterRows(current)"> <strong id=result></strong><p>Les 14 doublons publics sont les seuls candidats au retrait direct si leur copie privée est confirmée. Garder les médias et les 035 et 039. Les chemins de ce rapport sont privés.</p>'''+rows+'''<script>let current=-1;function filterRows(i){current=i;let k=0;document.querySelectorAll('section button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));for(let a of document.querySelectorAll('article')){a.hidden=false;let ok=(i<0||a.dataset.i==i)&&a.textContent.toLowerCase().includes(q.value.toLowerCase());a.style.display=ok?'':'none';if(ok)k++}document.querySelector('#result').textContent=k+' / 468'}filterRows(-1)</script>'''
Path('Bazar-012.html').write_text(out)
