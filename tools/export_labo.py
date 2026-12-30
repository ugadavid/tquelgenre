"""Reconstitue une copie HTML transportable du Labo à partir des fichiers publiés."""
import argparse
import base64
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
folder = root / 'swipe/labo'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('destination', type=Path, help='Nouveau fichier HTML hors des sources')
args = parser.parse_args()
index = json.loads((root / 'docs/atelier/inventaire.json').read_bytes())
html = (folder / 'index.html').read_bytes()
if hashlib.sha256(html).hexdigest() != index['sha256']:
    raise SystemExit('Inventaire à régénérer avant export')
for script in index['scripts']:
    code=(folder/script['fichier']).read_bytes()
    tag=('<script defer src="'+script['href']+'"></script>').encode()
    if html.count(tag)!=1 or hashlib.sha256(code).hexdigest()!=script['sha256'] or b'</script' in code.lower():
        raise SystemExit('Module incohérent '+script['fichier'])
    html=html.replace(tag,b'<script>'+code+b'</script>')
for sheet in index['styles']:
    css=(folder/sheet['fichier']).read_bytes()
    if hashlib.sha256(css).hexdigest()!=sheet['sha256']:
        raise SystemExit('Feuille incohérente : '+sheet['fichier'])
    link = ('<link rel="stylesheet" href="'+sheet['href']+'">').encode()
    if html.count(link)!=1:
        raise SystemExit('Lien CSS absent ou dupliqué')
    html=html.replace(link,b'<style>'+css+b'</style>')
for entry in index['ressources']:
    name = entry.get('fichier')
    if not name:
        continue
    path = (folder / name).resolve()
    if not path.is_relative_to((folder / 'assets').resolve()):
        raise SystemExit('Chemin inattendu')
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != entry['sha256'] or name.encode() not in html:
        raise SystemExit('Ressource incohérente : '+name)
    html = html.replace(name.encode(), ('data:'+entry['type']+';base64,').encode()+base64.b64encode(data))
with args.destination.open('xb') as dest:
    dest.write(html)
print(len(html), 'octets')
