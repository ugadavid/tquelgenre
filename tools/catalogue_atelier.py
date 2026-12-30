"""Construit le catalogue léger du bureau depuis le registre FRONT-001."""
from pathlib import Path
import json
import re
root = Path(__file__).resolve().parents[1]
data = json.loads((root/'docs/atelier/inventaire.json').read_text(encoding='utf-8'))
out = root/'swipe/atelier'
read = lambda file: (root/file).read_text(encoding='utf-8')
notes = {int(i):s for i,s in re.findall(r'^\| (\d+) \| [^|]+\| (.*?) \|$',read('docs/pris-sur-le-fait.md'),re.M)}
# Instants de mise en scène. Un nouvel identifiant reçoit le milieu par défaut.
cue = dict(ask=850,wave=1350,peek=3350,yawn=4500,climb=3400,fish=4800,vacation=6600,
           signal=5200,lunch=5700,camp=8400,village=9800,census=9400,insist=5100,
           trampoline=3400,pushTogether=5100,polish=6800,spotlight=7200,typo=6500,transfer=2300)
cards = []
for item in data['île']:
    fn=item['id'].split('/')[1]
    n=item['numéro']
    cards.append(dict(id='ile.'+fn,title=item['titre'],group='Île',ms=item['ms'],number=n,
                      note=item['repères'],story=notes.get(n,''),variants=item['réactions'],
                      carry=item['souvenir'],cue=cue.get(fn,item['ms']//2),line=item['ligne']))
photos={a['id']:a for a in data['album']}
for item in data['duos']:
    family,key=item['id'].split('/')
    photo=photos.get(key,{})
    cards.append(dict(id=family+'.'+key,title=item['titre'],group='Surprises' if photo else 'Duo',
                      ms=item['ms'],note=item['description'],story=photo.get('alt',''),lines=photo.get('lines',[])))
for key,title,desc,ms in data['réglagesEtCollections']['fêtes']:
    cards.append(dict(id='fete.'+key,title=title,group='Fêtes',note=desc,ms=int(ms)))
for key,title,note in [('intro','Bienvenue chez nous !','La banderole et Miette'),('glisse','Glissé et tournis','Le regard suit la carte'),
                       ('flip','Retourner la carte','Recto et verso'),('ok','Bonne réponse','Envoi à droite'),('ko','Erreur','Envoi à gauche')]:
    cards.append(dict(id='essai.'+key,title=title,group='Gestes et accueil',note=note))
# Repères documentés, sans déduire qu’une fiche non renseignée est silencieuse.
sounds = dict(transfer='POC du tampon',peek='POC de la carte',climb='POC de l’étoile',
              trampoline='POC du pied',vacation='POC de la chaise longue',concert='Guitare, batterie, POC',
              selfie='Déclencheur photo',spy='Sifflement',secret='Rires',soap='Bulles',flip='Retournement')
versions = dict(zip('trampoline typo fish climb camp polish vacation signal lunch village census insist pushTogether spotlight ask wave peek yawn transfer'.split(),
                    [101,102,103,104,105,106,*range(108,121)]))
for card in cards:
    family,key=card['id'].split('.')
    if key in sounds:
        card['sound']=sounds[key]
    if family=='ile' and key in versions:
        card['release']='0.1.1.'+str(versions[key])
assert len(set(x['id'] for x in cards))==len(cards)
assert all(0<c['cue']<c['ms'] for c in cards if 'cue' in c)
# Séparer les anciennes entrées de navigation des scènes désormais alimentées par le registre.
rows=json.loads(read('swipe/atelier/donnees.js').split(' = ',1)[1].strip().rstrip(';'))
rows=[r for r in rows if r[0] not in (1,2)]
def save(name, value):
    (out/(name+'.js')).write_text('const '+name+' = '+json.dumps(value,ensure_ascii=False,indent=1)+';\n',encoding='utf-8')
save('catalogue',cards)
(out/'donnees.js').write_text('const inventaire = '+json.dumps(rows,ensure_ascii=False,indent=1)+';\n',encoding='utf-8')
print(len(cards), 'fiches')
