from pathlib import Path
import json,sys
D=Path(__file__).parent
out=Path(sys.argv[1])
def read(n):return (D/n).read_text(encoding='utf8')
def lines(n):return [l.split('|') for l in read(n+'.txt').splitlines()]
families=lines('domaines')
obs=lines('observations')
nodes={}
md=read('notice.md')+'\n## Les familles et leurs domaines\n'
for i,(title,*ds) in enumerate(families,1):
 f=f'F{i:02}'
 nodes[f]=[title,[]]
 md+=f'\n### {f} · {title}\n\n'
 for j,d in enumerate(ds,1):
  k=f+f'.{j:02}'
  nodes[k]=[d,[f]]
  md+=f'- {k} · {d}\n'
md+='\n## Épreuves de la cartographie\n\n'
for i,(o,t) in enumerate(obs,1):md+=f'- **E{i:02} · {o}** — {t}\n'
(out/'TQG-PED-022a-Cartographie.md').write_text(md,encoding='utf8')
pics=json.load(open(sys.argv[2])) if len(sys.argv)>2 else {}
cards=[]
links={}
for f,groups in zip(['13.06','17.09'],[
'''1302 709 709 711 704 710 709 709 709 709 709 1310
711 710 711 710 711 701 1701 1106 1110 1209 1106 1209
2301 1001 2301 1112 705 1707 1109 1109 1112 1112 1109 707
709 709 709 709 710 709 707 707 709 1309 1302 1302
1109 1105 1109 2105 1109 1111 1110 1509 1209 1209 1209 1409
1110 1110 1106 704 2111 707 1110 1106 1111 1111 1202 1106''',
'''1002 1013 1009 1009 1009 1009 1004 1009 1014
1010 1010 1010 1014 1010 1309 1309 1309 1310
1011 1014 1011 1011 1011 1011 1011 1011 1011
1011 1011 1011 1011 1011 1011 1014 1011 1014
1009 1009 1012 1012 1012 1009 1012 1012 1012
1013 1013 1013 1013 1013 1013 1013 1013 1013
1403 1001 1014 1014 1101 1004 1309 1309 1309
2301 1109 1109 1112 1004 1004 1109 1111 1106''']):
 data=json.loads(Path(f+'.json').read_text(encoding='utf8'))['data']
 scenes={s[0]:s[1] for s in data['sc']}
 assert len(data['cards'])==len(groups.split())==72
 for i,(c,k) in enumerate(zip(data['cards'],groups.split())):
  assert c['id']==f'{i//(6 if f=="13.06" else 9)+1:02}'+chr(65+i%(6 if f=='13.06' else 9))
  id=f+'-'+c['id']
  cards.append(dict(id=id,w=c['w'],a=c['a'],g=c['genre'],d=c['d'],x=[x[2] for x in c['x']],s=scenes[c['id'][:2]],pic=pics[id] if pics else ''))
  a=[k]
  if f=='13.06':
   if i in (0,11,36,40,42,46,47):a+=['709']
   if i in (1,16):a+=['1701']
   if i in (19,21,54,62,67,69):a+=['1110']
   if i in (33,35,49,51,53):a+=['1109']
   if i==55:a+=['1209']
  else:
   if 1<=i<=53 or i in (56,58,60,61,62):a+=['1004']
   if i in (4,5,28):a+=['1310']
   if i in (66,67):a+=['1109']
   if i==68:a+=['1112']
  links[id]=dict.fromkeys(['F'+t.zfill(4)[:2]+'.'+t[-2:] for t in a],'Proposé')
  assert links[id].keys()<=nodes.keys()
print(len(nodes)-len(families),len(obs),len(cards),len(set(c['w'] for c in cards)),sum(map(len,links.values())))
payload=json.dumps([cards,nodes,links,obs],ensure_ascii=False).replace('<',r'\u003c')
(out/'TQG-PED-022a-Jardin.html').write_text(read('jardin.html').replace('/*DATA*/null',payload),encoding='utf8')
