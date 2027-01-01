'use strict';
const el=id=>document.getElementById(id);
let report='',timer,serial=0;
function node(tag,text,cls=''){let e=document.createElement(tag);e.textContent=text;e.className=cls;return e}
function statusText(t,cls=''){el('status').className=cls;el('status').textContent=t}
function clearReport(){
 el('dashboard').hidden=true;report='';
 for(let k of ['examples','quote','report','metrics','infra','versions','missing','tag'])el(k).replaceChildren();
}
function lock(){
 clearTimeout(timer);clearReport();el('bye').hidden=true;el('login').hidden=false;el('key').value='';
}
async function request(action,params){
 const o={cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(30000)};
 if(params)Object.assign(o,{method:'POST',headers:{'Content-Type':'application/json','X-TQG':'010'},body:JSON.stringify(params)});
 const res=await fetch('/api/v1/index.php?action='+action,o);
 if(!(res.headers.get('content-type')||'').includes('application/json'))throw Error('API introuvable. Vérifie le transfert de /api/v1/ et la version de PHP.');
 const data=await res.json();
 if(!res.ok){if(res.status===401)lock();throw Error([data.erreur,data.etape,'Réf. '+data.ref].filter(Boolean).join(' · '))}
 return data;
}
function show(data){
 const rows=data.controles,s=data.siphon;
 const title=data.conforme?'Tout est en place !':'Contrôle à vérifier';
 statusText(title+' · '+data.valides+'/'+rows.length+' · '+new Date(data.utc).toLocaleString('fr-FR')+' · Réf. '+data.ref,data.conforme?'good':'warn');
 for(let [n,l] of [[data.valides+'/'+rows.length+'','Contrôles'],[rows[0].reel,'Tables'],[rows[1].reel,'Vues'],[rows[7].reel,'Cartes jouables']]){
  const item=node('div',l);item.prepend(node('strong',n));el('metrics').append(item)
 }
 const found=s.exemples.find(x=>x.phrase===s.temoin);
 el('tag').className='pill '+(s.ok?'good':'warn');el('tag').textContent=s.ok?'Retrouvé !':'À vérifier';
 el('quote').textContent=found?'« '+found.phrase+' »':'La phrase témoin manque dans les usages du siphon.';
 el('openExamples').textContent=s.exemples.length+' exemples d’usage';
 for(const x of s.exemples)el('examples').append(node('li',x.phrase));
 el('versions').textContent='PHP '+data.php+' · MySQL '+data.mysql+' · Coulisses';
 for(const [label,ok] of Object.entries(data.infra))el('infra').append(node('span',(ok?'✓ ':'! ')+label,'pill '+(ok?'good':'warn')));
 if(data.manquants.length)el('missing').textContent='Objets absents ou de type inattendu · '+data.manquants.join(', ');
 if(data.anomalies?.length){
  el('missing').style.whiteSpace='pre-wrap';
  el('missing').textContent+=[el('missing').textContent?'\n':'',data.anomalies.join('\n')].join('');
 }
 for(const x of rows){let tr=node('tr','');for(const v of [x.nom,x.attendu,x.reel])tr.append(node('td',v));let td=node('td','');td.append(node('b',x.ok?'OK':'Écart','pill '+(x.ok?'good':'warn')));tr.append(td);el('report').append(tr)}
 report=[el('versions').textContent,el('status').textContent,Object.entries(data.infra).map(([k,v])=>k+' '+(v?'OK':'Écart')).join(' · '),el('missing').textContent,...rows.map(x=>[x.nom,x.attendu,x.reel,x.ok?'OK':'Écart'].join(' | ')),el('tag').textContent,el('quote').textContent].join('\n');
 el('dashboard').hidden=false;
}
async function run(action,params){
 let id=++serial;
 clearReport();el('retry').hidden=true;statusText('Un instant, on vérifie les tuyaux…');
 for(const b of document.querySelectorAll('button'))b.disabled=true;
 try{
  if(action!=='diagnostic'){
   const data=await request(action,params);if(id!==serial)return;
   if(!data.connecte){lock();statusText(action==='logout'?'Session fermée.':'Accès réservé à l’administration.');return}
  }
  el('login').hidden=true;el('bye').hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>{serial++;lock();statusText('Session expirée.')},1800000);
  const data=await request('diagnostic');if(id===serial)show(data)
 }catch(e){if(id===serial){statusText(e.message+' · Coulisses','warn');el('retry').hidden=false}}
 finally{for(const b of document.querySelectorAll('button'))b.disabled=false}
}
el('login').onsubmit=e=>{e.preventDefault();const cle=el('key').value.trim();el('key').value='';run('login',{cle})};
el('refresh').onclick=()=>run('diagnostic');el('retry').onclick=()=>run('session');el('bye').onclick=()=>run('logout',{});
el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report);el('copy').textContent='Copié ✓'}catch{el('copy').textContent='Copie impossible'}setTimeout(()=>el('copy').textContent='Copier le bilan',1800)};
addEventListener('pagehide',()=>{serial++;lock()});
addEventListener('pageshow',e=>{if(e.persisted)run('session')});
if(location.protocol==='https:')run('session');else statusText('Ouvre cette page en HTTPS sur ton domaine.','warn');
