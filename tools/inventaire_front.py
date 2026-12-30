"""TQG-FRONT-001. Lecture statique de la référence, sans navigateur ni réseau."""
import argparse
import base64
import hashlib
import json
import re
from collections import Counter
from pathlib import Path
from html.parser import HTMLParser

root = Path(__file__).resolve().parents[1]
out = root / 'docs/atelier'
raw = (root / 'swipe/labo/index.html').read_bytes()
document = raw.decode()
lines = document.splitlines()
scripts = []
modules = {}
folder = root/'swipe/labo'
for href, path in re.findall(r'<script defer src="((js/[a-z0-9-]+\.js)\?v=[0-9.]+)"></script>',document):
    code = (folder/path).read_bytes()
    modules[path] = code.decode()
    scripts.append(dict(href=href,fichier=path,octets=len(code),sha256=hashlib.sha256(code).hexdigest()))
assert [s['fichier'] for s in scripts]==sorted(p.relative_to(folder).as_posix() for p in (folder/'js').glob('*.js'))
javascript = '\n'.join(modules.values())
version = re.search('application-version" content="([^"]+)', document)[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true')
args = parser.parse_args()


def emit(name, data):
    path = out / name
    if args.check:
        if path.read_bytes() != data.encode():
            raise SystemExit('Écart avec la référence : ' + name)
    else:
        path.write_bytes(data.encode())


def capture(pattern, text=javascript):
    m = re.search(pattern, text, re.S)
    if not m:
        raise ValueError(pattern)
    return m[1]


def block(key):
    return capture(r'const '+key+r'=(.*?);\n')


# Une ligne de registre par occurrence, y compris les ressources identiques.
assets = []
styles = []
sources = {}
for href, path in re.findall(r'<link rel="stylesheet" href="((style-[a-z0-9-]+\.css)\?v=[0-9.]+)">',document):
    css = (root/'swipe/labo'/path).read_bytes()
    sources[path] = css.decode().splitlines()
    styles.append(dict(href=href,fichier=path,octets=len(css),sha256=hashlib.sha256(css).hexdigest()))
assert list(sources)==sorted(p.relative_to(root/'swipe/labo').as_posix() for p in (root/'swipe/labo').glob('style-*.css'))
sources['index.html']=lines
sources.update({name:code.splitlines() for name,code in modules.items()})
def numbered():
    for path,rows in sources.items():
        for n,line in enumerate(rows,1):
            yield path,n,line
pattern = r'(?:data:([\w+./-]+);base64,|const (\w+PCM)=\x27)([A-Za-z0-9+/=]+)'
pattern += r'|(assets/(?:[a-z]+/)+[a-z0-9-]+-[a-f0-9]{10}\.(?:webp|ttf|woff|pcm))'
for origin,n,line in numbered():
    for k, m in enumerate(re.finditer(pattern, line), 1):
        mime, pcm, payload, path = m.groups()
        if path:
            data = (root/'swipe/labo'/path).read_bytes()
            mime = 'audio/pcm' if path.endswith('.pcm') else 'image/webp' if path.endswith('.webp') else 'font/'+path.split('.')[-1]
            if not path.endswith('-'+hashlib.sha256(data).hexdigest()[:10]+'.'+path.split('.')[-1]):
                raise ValueError('Empreinte incorrecte : '+path)
        else:
            data = base64.b64decode(payload, validate=True)
        if mime == 'image/webp':
            assert data[:4] == b'RIFF' and data[8:12] == b'WEBP'
        context = re.findall(r'--[\w-]+|font-family:[\w -]+|const \w+', line[:m.start()])
        label = pcm or (context[-1] if context else line.split('{')[0][:40])
        assets.append(dict(source=label, document=origin, ligne=n, rang=k, type=mime or 'audio/pcm',
                           fichier=path, base64=len(payload or ""), octets=len(data), sha256=hashlib.sha256(data).hexdigest()))
counts = Counter(x['type'] for x in assets)
sizes = {t: sum(x['base64'] for x in assets if x['type']==t) for t in counts}


class Surface(HTMLParser):
    def __init__(self):
        super().__init__()
        self.items = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if 'id' in d or tag in ('svg','dialog','input','button','select','textarea','canvas','audio','video','a'):
            self.items.append([self.getpos()[0],tag,d.get('id'),d.get('aria-label') or d.get('title'),d.get('type')])


page = Surface()
page.feed(document)
page.close()
symbols = {}
for key, regex in {
    'fonctions':r'\bfunction\s+([\w$]+)\s*\(',
    'constantes':r'\bconst\s+([\w$]+)\s*=',
    'animationsCSS':r'@keyframes\s+([\w-]+)',
    'événements':r"""addEventListener\(['"]([\w-]+)""",
    'gestionnaires':r'\.on([a-z]+)\s*=',
    'stockage':r'tquelgenre\.swipe\.labo\.[\w.]+',
}.items():
    symbols[key]=[[path,n,v] for path,n,line in numbered() for v in re.findall(regex,line)]
hashes = sorted(set(re.findall(r"'(#[\w-]+)'",'\n'.join(l for l in javascript.splitlines() if 'location.hash' in l and ('Link=' in l or 'location.hash===' in l)))))
hashes = [x for x in hashes if not x.endswith('Level') and x != '#book']
objects = {}
for key in ('typefaces','stocks','inks','themes'):
    objects[key] = dict(re.findall(r"^ (\w+):\s*(?:\[(?:\s*)|\{(?:name|label):)'([^']+)'",block(key),re.M))
for key in ('suits','dayLooks','soundNames','tones'):
    objects[key] = dict(re.findall(r"""(\w+):['"]([^'"]+)""",block(key)))
for key in ('volumeDefaults','defaults'):
    objects[key] = dict(re.findall(r"(\w+):([^,}\n]+)",block(key)))
objects['pulses'] = json.loads(re.sub(r'(\w+):',r'"\1":',block('pulses')))
objects['fêtes'] = re.findall(r"(\w+):\{name:'([^']+)',caption:'([^']+)',duration:(\d+)",block('milestones'))
objects['mots'] = re.findall(r"\['([^']+)',([01]),",block('words'))
for key in ('rareSet','secretSet','goldSet','mythShot'):
    objects[key] = dict(re.findall(r"id:'([^']+)',title:'([^']+)'",block(key)))
album = json.loads(capture(r'const entries=(\[\{"id": "caught".*?\]);'))
for photo in album:
    del photo['photo']
surprises = re.findall(r"'(\w+)'",capture(r'const surprises=\[(.*?)\]'))
durations = dict(re.findall(r'(\w+):(\d+)',block('durations')))
pairs = re.findall(r"\['(\w+)','([^']+)','([^']+)'",block('pairSceneList'))
assert len(pairs)==len(durations)==35 and set(durations)=={p[0] for p in pairs}
assert len(surprises)==len(album)==26 and set(surprises)=={a['id'] for a in album}
duos = [dict(id=('absence/' if id in surprises else 'duo/')+id, titre=name,
             description=desc, ms=int(durations[id])) for id,name,desc in pairs]
island = re.findall(r"\['([^']+)',(\w+)\]",block('scenes'))
kinds = 'grin tug card puff star sock fold ready picnic night house roll wind stretch/flight/foot/relief flip read clap berry hug'.split()
times = dict(re.findall(r'(\w+):(\d+)',capture(r'const duration=\{(hug:.*?)\}\[kind\]')))
assert len(island)==len(kinds)==19 and set(times)==set('/'.join(kinds).split('/'))
props = ['regard, bouton','salut, main','carte mystère','joues de hamster','étoile','canne, chaussette',
         'chaise longue, parasol','pancarte','Miette, nappe, assiette','Miette, tente, bonnet',
         'Miette, maison, brouette','Miette, recensement','bras, moulinet','bouton, ressorts',
         'bouton, étoiles','lunettes, chiffon','flèche, salut','Miette, autocollant, fraise','Miette, valise, doudou, tampon']
carry = dict(star='Étoile',sock='Chaussette',night='Bonnet',read='Lunettes',berry='Autocollant')
scenes = []
islandFile=next(path for path,code in modules.items() if 'function finishScene(' in code)
islandCode=modules[islandFile]
for i, ((title,fn),kind,tags) in enumerate(zip(island,kinds,props,strict=True),1):
    start = islandCode.index('function '+fn+'()',islandCode.index('function finishScene('))
    part = islandCode[start:islandCode.index("finishScene('",start)+100]
    duration = int(capture(r"duration[=:](\d+)",part)) if fn!='peek' else int(capture(r"finishScene\('peeking',(\d+)",part))
    scenes.append(dict(id='île/'+fn, numéro=i, titre=title, ms=duration, document=islandFile, ligne=islandCode.count('\n',0,start)+1,
                       repères=tags, réactions={k:int(times[k]) for k in kind.split('/')}, souvenir=carry.get(kind)))
assert len(objects['mots'])==16 and len([s for s in scenes if s['souvenir']])==5
assert len(hashes)==24 and len(objects['fêtes'])==5
assert {a['type'] for a in assets} == {'font/ttf','font/woff','image/webp','audio/pcm'}
for a in assets:
    src = a['source']
    i = a['rang']-1
    if src=='const pictures':
        a['libellé']=objects['mots'][i][0]
    elif src=='const entries':
        a['libellé']=album[i]['title']
    elif src in ('const rareArt','const secretArt','const goldArt','const mythArt'):
        key=src.split()[1].replace('Art','Set').replace('mythSet','mythShot')
        a['libellé']=list(objects[key].values())[i]
    elif src=='--vista':
        a['libellé']=capture(r'data-scene=(\w+)',sources[a['document']][a['ligne']-1])
    elif a['type']=='audio/pcm':
        a['ms']=round(a['octets']/48,2)
data = dict(version=version,scripts=scripts,styles=styles,sha256=hashlib.sha256(raw).hexdigest(),octets=len(raw),lignes=len(lines),
            taillesBase64=sizes,ressources=assets,fragments=hashes,réglagesEtCollections=objects,
            île=scenes,duos=duos,album=album,colonnesDOM=['ligne','balise','id','libellé','type'],
            dom=page.items,symboles=symbols)
emit('inventaire.json',json.dumps(data,ensure_ascii=False,indent=1)+'\n')
print(version,len(raw),len(lines),counts,sizes,len(assets),len(set(a['sha256'] for a in assets)))
print(Counter(x[1] for x in page.items).most_common(10),{k:len(v) for k,v in symbols.items()})
print(hashes,{k:len(v) for k,v in objects.items()})

md = ['# Catalogue de la référence '+version,'',
      'Généré par [inventaire_front.py](../../tools/inventaire_front.py). [Retour au dossier](README.md) · [Données et index](inventaire.json). Durées nominales en millisecondes. [Île](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#hesitation) · [Duo](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#complices) · [Surprises](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#surprises).','',
      '## Île et interruptions','',
      '| N° | Scène et source | Durée | Repères de recherche | Réaction et durée | En partie |',
      '|---|---|---:|---|---|---|']
for row in scenes:
    react = ', '.join(f'{k} ({v})' for k,v in row['réactions'].items())
    md.append(f"| {row['numéro']} | {row['titre']} · `{row['id']}` {row['document']} L{row['ligne']} | {row['ms']} | {row['repères']} | {react} | {row['souvenir'] or '—'} |")
md += ['', 'Pour le trampoline, les seuils sont 680, 6 568 et 8 300 ms. Le [carnet](../pris-sur-le-fait.md) décrit les gags. Les mots-clés sont éditoriaux. Les identifiants qualifiés servent à distinguer les homonymes.','',
       '## Complicités et retour du joueur','',
       '| Identifiant | Titre | Durée | Indice |','|---|---|---:|---|']
for d in duos:
    md.append(f"| `{d['id']}` | {d['titre']} | {d['ms']} | {d['description']} |")
md += ['', '## Fêtes de série','']
for key,name,caption,ms in objects['fêtes']:
    md.append(f'- {caption} · {name} (`{key}`, {ms} ms)')
md += ['','## Graphisme et collections','']
for key in ('themes','typefaces','inks','stocks','suits','dayLooks','rareSet','secretSet','goldSet','mythShot'):
    md.append('- `'+key+'` · '+', '.join(objects[key].values()))
md += ['', '## Son et vibrations','',
       'Les niveaux viennent de la déclaration initiale. Un tiret indique un réglage par timbre. Les sons disponibles ne se limitent pas aux échantillons PCM.','',
       '| Clé | Usage | Niveau initial |','|---|---|---:|']
for key,name in objects['soundNames'].items():
    md.append(f"| `{key}` | {name} | {objects['volumeDefaults'].get(key+'Level','—')} |")
md += ['','Timbres de réponse · '+', '.join(objects['tones'].values())+'.','',
       'Vibrations en ms · '+', '.join(f'{k} {v}' for k,v in objects['pulses'].items())+'.','',
       '## Ressources du Labo','',
       'La colonne Base64 compte uniquement les caractères de la charge encodée. Zéro indique un fichier externe. Le registre JSON conserve les chemins et les empreintes SHA-256.','',
       '| Fichier, ligne et rang | Repère | Format | Base64 | Octets décodés |','|---|---|---|---:|---:|']
for a in assets:
    md.append(f"| {a['document']} L{a['ligne']}.{a['rang']} | {a['source']} {a.get('libellé','')} | {a['type']} | {a['base64']} | {a['octets']} |")
emit('catalogue.md','\n'.join(md)+'\n')
