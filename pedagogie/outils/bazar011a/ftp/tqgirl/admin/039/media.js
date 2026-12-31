const lab=$('#atelier')
let photo38,target38,slot38,local38,rec38,waiting38=false,library38=[],object38=[],batch38=[],archive38=[]
const count38=(i,p)=>raw.library.filter(r=>r.sens_id==i&&(r.cible==='image')===p).length
const pick38=r=>Number(r.retenu)===1
const file38=r=>url+'?version='+r.id
const safe38=(k,d='')=>{try{return localStorage.getItem('tqg38.'+k)||d}catch{return d}}
function pref38(k,v){try{localStorage.setItem('tqg38.'+k,v)}catch{}}
function info38(t){$('#notice38').textContent=t}
function temp38(b){let f=URL.createObjectURL(b);object38.push(f);return f}
function free38(){if($('#preview38'))$('#preview38').innerHTML='';object38.forEach(f=>URL.revokeObjectURL(f));object38=[];local38=null;window.mediaDirty=false}
function leave38(){
 if(waiting38||rec38){info38('Termine d’abord l’opération en cours.');return false}
 if(wizard39){info38('Termine ou annule la calibration.');return false}
 if(local38&&!confirm('Abandonner la proposition locale non déposée ?'))return false
 free38();return true
}
lab.oncancel=e=>{e.preventDefault();exit38()}
function exit38(){if(leave38()){clearLinks39();lab.close();lab.innerHTML='';draw();show()}}
const presence011=[0,0]
function toggle011(n){
 presence011[Number(photo38)]=n
 rail38()
 if(n&&library38.length&&!local38&&!waiting38&&!wizard39&&!rec38){
  const next=library38.includes(target38)?target38:library38[0]
  if(next!==target38||(!photo38&&n===1&&!raw.library.some(r=>r.sens_id==next&&r.cible===slot38)))choose38(next)
 }
}
function work38(photo){
 if(busy||dirty[id])return notify('Enregistre ou annule la fiche avant de changer d’espace.')
 if(lab.open&&!leave38())return
 photo38=photo;target38=target38&&lab.open?target38:id||search(q.value)[0][0]?.id||D.senses[0]?.id
 if(!target38)return notify('Aucune fiche disponible')
 slot38=photo?'image':'mot-normal'
 lab.innerHTML=`<div class="top38"><div class=row><button onclick="exit38()">← Retour</button><h2 class=grow>${photo?'🖼️ Galerie':'🎙️ Studio'} <span class=pill>039</span></h2><button class=on onclick="work38(!photo38)">${photo?'🎙️ Studio':'🖼️ Galerie'}</button><button onclick="help38a()">? Aide</button><button onclick="toWord38()">📖 Fiche</button></div><div role=status id=notice38>Bibliothèque privée · choix partagé avec la fiche</div></div>
 <div class=split38><div class=rail38><div role=group aria-label="Versions déposées" id=presence011></div><input id=find38 type=search placeholder="Mot, code, collection…" oninput="rail38()"><select id=filter38 onchange="rail38()"><option>Toutes les fiches</option><option>Sans choix 039</option><option>Avec choix 039</option><option>★ Favoris</option></select><div id=words38></div></div><div id=desk38></div></div>`
 if(!lab.open)lab.showModal();desk38()
}
function toWord38(){if(leave38()){clearLinks39();lab.close();lab.innerHTML='';openWord(target38)}}
function rail38(){
 const z=norm($('#find38').value),f=$('#filter38').selectedIndex
 const base011=D.senses.filter(s=>{
  const i=s.id,a=data(i),ok=raw.library.some(r=>r.sens_id==i&&r.cible===(photo38?'image':'mot-normal')&&pick38(r))
  return (!z||[a.name,code('MOT',i),...uses(i).map(u=>book(u).titre)].some(t=>norm(t).includes(z)))&&(!f||f===1&&!ok||f===2&&ok||f===3&&a.pin)
 })
 const selected=presence011[Number(photo38)]
 const ids=new Set(raw.library.filter(r=>(r.cible==='image')===photo38).map(r=>Number(r.sens_id)))
 const total=base011.length,withMedia=base011.filter(s=>ids.has(s.id)).length
 const counts=[total,withMedia,total-withMedia]
 const label=photo38?'image':'son'
 $('#presence011').innerHTML=['Toutes','Avec '+label,'Sans '+label].map((t,k)=>'<button type="button" aria-pressed="'+(k===selected)+'" onclick="toggle011('+k+')">'+t+' <b>'+counts[k]+'</b></button>').join('')
 const matches=base011.filter(s=>!selected||ids.has(s.id)===(selected===1))
 library38=matches.map(s=>s.id)
 $('#words38').innerHTML='<small>'+(matches.length?'Versions déposées · ✓ choix principal':'Aucune fiche correspondante')+'</small>'+matches.map(({id:i})=>`<button class="${i===target38?'on':''}" onclick="choose38(${i})">${pic(i)}<span>${esc(data(i).name)}<small>${code('MOT',i)} · ${count38(i,photo38)} versions</small></span>${raw.library.some(r=>r.sens_id==i&&r.cible===(photo38?'image':'mot-normal')&&pick38(r))?'✓':''}</button>`).join('')
}
function choose38(i){if(!i||!leave38())return;target38=i;slot38=photo38?'image':'mot-normal'
 if(!photo38&&presence011[0]===1){
  const versions=raw.library.filter(r=>r.sens_id==i&&r.cible!=='image')
  const known=slots38().map(([k])=>k)
  slot38=known.find(k=>versions.some(r=>r.cible===k))||versions[0]?.cible||slot38
 }
 desk38();lab.scrollTop=0;info38(code('MOT',i))}
function slots38(){
 const a=data(target38),out=[['mot',a.name],['article',(a.genre==='F'?'une ':'un ')+a.name]]
 if(a.plural)out.push(['pluriel','des '+a.plural])
 for(const u of uses(target38))for(const x of D.examples.filter(x=>x.usage_id===u.id))out.push(['phrase-'+u.id+'-'+x.rang,x.phrase])
 const slots=out.flatMap(([k,t])=>['normal','lent'].map(v=>[k+'-'+v,t+' · '+v]))
 for(const r of raw.library)if(r.sens_id==target38&&r.cible!=='image'&&!slots.some(([k])=>k===r.cible)&&/^[a-z0-9-]+$/.test(r.cible))slots.push([r.cible,'Ancienne cible · '+r.cible])
 return slots
}
function desk38(){
 clearLinks39()
 rail38()
 const a=data(target38),i=library38.indexOf(target38),rows=raw.library.filter(r=>r.sens_id==target38&&r.cible===slot38)
 $('#desk38').innerHTML=`<div class="box hero row">${pic(target38)}<div class=grow><small>${code('MOT',target38)} · ${a.genre} · ${uses(target38).length} usages</small><h1>${esc(a.name)}</h1><p>${esc(a.sens)}</p><div class=row><button onclick="choose38(${library38[i-1]||0})">←</button><button onclick="choose38(${library38[i+1]||0})">Suivant →</button><button onclick="next38()">Prochain sans choix</button></div></div></div>
 ${photo38?'':`<div class=box><label>À lire · mot, article, pluriel ou exemple<select onchange="changeSlot38(this)">${slots38().map(([k,t])=>'<option value="'+k+'" '+(slot38===k?'selected':'')+'>'+esc(t)+'</option>').join('')}</select></label><h2>${esc(slots38().find(r=>r[0]===slot38)?.[1])}</h2>${a.audio&&slot38==='mot-normal'?'<small>Voix de la fiche</small><audio controls src="'+esc(a.audio)+'"></audio>':''}${controls38()}</div>`}
 <div class=box><label>${photo38?'Importer une image PNG, WebP ou JPEG':'Importer un WAV'} · 6 Mo maximum<input type=file accept="${photo38?'image/png,image/jpeg,image/webp':'.wav'}" onchange="localFile38(this.files[0])"></label><div id=preview38></div>
 ${(photo38&&img(target38)||!photo38&&slot38==='mot-normal'&&a.audio)?'<button class=mini38 onclick="fromCard38()">Copier le média actuel de la fiche</button>':''}
 <details><summary>📦 Reprendre depuis les archives locales</summary><p>Vérifie le sens avant de copier. Les originaux restent en place.</p><button onclick="legacy38()">Afficher les archives</button><div id=archives38></div></details>
 ${photo38?'<details><summary>Importer un ZIP de la Galerie</summary><input type=file accept=".zip" onchange="zipView38(this.files[0])"><div id=batch38></div></details>':''}</div>
 <h2>${photo38?'Mes illustrations':'Mes prises'} · ${rows.length}</h2><div class=grid>${rows.map(card38).join('')||'<p class=box>Aucune version pour cette cible. Le contenu antérieur reste sur la fiche.</p>'}</div>`
}
function next38(){let t=library38.indexOf(target38)+1;let i=[...library38.slice(t),...library38.slice(0,t)].find(i=>!raw.library.some(r=>r.sens_id==i&&r.cible===(photo38?'image':'mot-normal')&&pick38(r)));if(i)choose38(i);else info38('Tous les mots visibles ont un choix principal.')}
function changeSlot38(el){if(!leave38()){el.value=slot38;return}slot38=el.value;desk38()}
function card38(r){
 const src=file38(r),k="'"+r.id+"'",ok=pick38(r)
 return `<div class="box ${ok?'picked38':''}"><small>${ok?'★ Retenue · ':''}${esc(r.cree)} UTC · ${Math.ceil(r.octets/1024)} Ko</small><h3>${esc(r.titre)}</h3>
 ${photo38?'<img loading=lazy class=photo38 alt="'+esc(r.alternative)+'" src="'+src+'"><p>'+esc(r.alternative)+'</p><small>'+esc(r.credit)+'</small>':'<audio controls preload=none src="'+src+'"></audio>'}
 <div class=row><button class=primary onclick="action38('${ok?'clear':'select'}',${k})">${ok?'Retirer le choix':'Retenir'}</button><button onclick="action38('edit',${k})">Modifier</button>
 ${photo38?'':'<button onclick="remix38('+k+')">Retravailler</button>'}
 ${!photo38&&r.mime==='audio/wav'?'<button onclick="archive39('+k+')">📁 Archiver sur ZI</button>':''}
 <a href="${src}" download="${r.id}.${r.mime.split('/')[1]}">Télécharger</a>${ok?'':'<button class=danger38 onclick="action38(\'delete\','+k+')">Effacer</button>'}</div></div>`
}
async function task38(fn){
 if(waiting38||rec38||wizard39)return
 waiting38=true;$('#desk38').inert=true;info38('Opération en cours…')
 try{await fn()}catch(err){if(err.name==='AbortError'){info38('Opération annulée · aucun retrait demandé');return}info38(err.message+' · En cas de doute, recharge avant de recommencer.')}
 finally{waiting38=false;$('#desk38').inert=false}
}
async function send38(op,p={},i=target38){
 let r=await request(url,{op,id:i,slot:slot38,revision:raw.revision,...p})
 if(r.dest!==i||!r.key||r.library.some(t=>t.id===r.key)===(op==='delete'))throw Error('État non confirmé')
 raw.library=r.library;raw.revision=r.revision;raw.ref=r.ref
 return r
}
async function action38(op,key){
 if(waiting38||rec38||wizard39||local38)return info38('Termine ou abandonne la prise locale avant de modifier les versions.')
 let r=raw.library.find(t=>t.id===key),p={key}
 if(op==='delete'&&!confirm('Effacer définitivement cette version ?'))return
 if(op==='edit'){
  p.title=prompt('Titre',r.titre);if(!p.title)return
  if(photo38){p.alt=prompt('Texte alternatif',r.alternative);if(p.alt==null)return;p.credit=prompt('Crédit',r.credit);if(p.credit==null)return}
 }
 await task38(async()=>{
  let ack=await send38(op,p),fresh=await request(url)
  if(fresh.revision!==ack.revision)throw Error('Nouvelle modification détectée')
  init(fresh);desk38();info38((ack.clean===false?'Référence retirée · fichier privé non effacé · ':'✓ Enregistré et relu · ')+ack.ref)
 })
}
function read38(blob){return new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(r.result.replace(/^data:[^,]*;base64,/, 'data:application/octet-stream;base64,'));r.onerror=no;r.readAsDataURL(blob)})}
function stage38(blob,title,alt='',credit='',original=null){
 if(!blob.size||blob.size>6000000)throw Error('Fichier vide ou supérieur à 6 Mo')
 free38();local38={blob,original};window.mediaDirty=true
 const src=temp38(blob)
 $('#preview38').innerHTML=`<div class=mint>${photo38?'<img class=photo38 src="'+src+'">':'<audio controls src="'+src+'"></audio>'}
 <label>Titre<input maxlength=180 id=title38 value="${esc(title)}"></label>${photo38?'<label>Texte alternatif<textarea id=alt38 maxlength=500>'+esc(alt)+'</textarea></label><label>Crédit<input id=credit38 maxlength=1000 value="'+esc(credit)+'"></label>':''}
 <div class=row><button class=primary onclick="deposit38()">Déposer dans la bibliothèque</button><a download="TQG-${target38}.${photo38?blob.type.split('/')[1]:'wav'}" href="${src}">Télécharger</a><button onclick="free38();desk38()">Abandonner</button></div></div>`
 info38('Aperçu local · le dépôt ne change pas la version retenue');$('#preview38').scrollIntoView({block:'nearest'})
}
async function localFile38(f){if(!f||!leave38())return;if(!photo38)return task38(()=>decode39(f,f.name));try{stage38(f,f.name)}catch(e){info38(e.message)}}
async function deposit38(){
 if(!local38)return
 await task38(async()=>{
  const title=$('#title38').value,alt=$('#alt38')?.value||'',credit=$('#credit38')?.value||''
  if(local38.mode==='mix'&&!confirm('Envoyer uniquement le rendu optimisé ? Pense à conserver le brut.')){info38('Dépôt annulé');return}
  if(local38.original&&local38.mode==='zi')await zi38(local38.original)
  if(local38.original&&local38.mode==='both')await send38('add',{title:title+' · brut',src:await read38(local38.original)})
  const r=await send38('add',{title:title+(local38.samples?(local38.mode==='raw'?' · brut':' · optimisé'):''),alt,credit,src:await read38(local38.blob)})
  free38();desk38();state37();info38('✓ Version disponible · clique sur Retenir · '+r.ref)
 })
}
function old38(k){try{return localStorage.getItem('tqg014.'+k)}catch{return null}}
let device38=safe38('micro',old38('last')||'')
function profile38(){
 let p
 try{p=JSON.parse(safe38('mic.'+device38,old38(device38)))}catch{}
 return p||{auto:true,gain:0,target:-20,trim:false}
}
let remember39=safe38('remember','1')==='1'
let storage39=remember39?safe38('mode',old38('storage15')||'both'):'both'
function policy39(){
 pref38('remember',remember39?'1':'0')
 if(remember39)pref38('mode',storage39)
 else try{localStorage.removeItem('tqg38.mode')}catch{}
}
function controls38(){
 let p=profile38(),mode=storage39
 return `<div id=cal39></div><div class=row><button class=primary id=record38 onclick="record38(false)">🎙️ Enregistrer</button><div class=row id=normal39><button onclick="devices38()">Choisir le micro</button><button onclick="start39()">Calibrer · 3 mesures</button><button onclick="start39(true)">Test rapide</button></div></div><div id=mics38><small>Micro · ${esc(device38?safe38("deviceLabel","profil mémorisé"):"par défaut")}</small></div><meter min=0 max=1 high=.93 value=0 id=meter38></meter><small id=level38>Calibration · « ${esc(phrase39)} »</small>
 <details class=studio39 open onchange="compare39()"><summary>🎚️ Optimisation · gain et silences</summary><label><input id=auto38 type=checkbox ${p.auto?'checked':''}> Gain automatique</label><label>Niveau cible en dBFS<input type=number min=-28 max=-14 id=rms38 value="${Number(p.target)}"></label><label>Gain manuel en dB<input type=number min=-12 max=30 id=gain38 value="${Number(p.gain)}"></label><label><input type=checkbox id=trim38 ${p.trim?'checked':''}> Raccourcir les silences autour de la voix</label><button onclick="remember38()">Mémoriser ce profil</button> <button onclick="apply39(profile38());info38('Profil rechargé')">Recharger</button> <button onclick="forget39()">Oublier</button></details>
 <label>Conservation<select id=store38 onchange="storage39=this.value;policy39();refreshMix38()">${Object.entries({both:'Original et optimisé',raw:'Original uniquement',mix:'Optimisé uniquement',zi:'Original vérifié sur ZI + optimisé sur OVH'}).map(([v,t])=>'<option value="'+v+'" '+(v===mode?'selected':'')+'>'+t+'</option>').join('')}</select></label><label><input id=remember39 type=checkbox ${remember39?'checked':''} onchange="remember39=this.checked;policy39()"> Mémoriser ce choix sur ce navigateur</label>${ziPanel39()}`
}
const clamp38=(x,a,b)=>Math.max(a,Math.min(x,b))
function settings38(){return {auto:$('#auto38').checked,target:clamp38(+$('#rms38').value,-28,-14),gain:clamp38(+$('#gain38').value,-12,30),trim:$('#trim38').checked}}
function remember38(){const saved=keep39({...profile38(),...settings38()});compare39();info38(saved?'Profil mémorisé':'Profil actif uniquement pour cette séance')}
async function devices38(){
 if(!leave38())return
 await task38(async()=>{
 const stream=await navigator.mediaDevices.getUserMedia({audio:true});stream.getTracks().forEach(t=>t.stop())
 let ds=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput')
 $('#mics38').innerHTML='<select onchange="if(!leave38()){this.value=device38;return}device38=this.value;pref38(\'deviceLabel\',this.selectedOptions[0].textContent);pref38(\'micro\',device38);desk38()"><option value="">Micro par défaut</option>'+ds.map(d=>'<option value="'+esc(d.deviceId)+'" '+(d.deviceId===device38?'selected':'')+'>'+esc(d.label)+'</option>').join('')+'</select>';info38('Choisis ton micro')
 })
}
function wav38(samples,hz){
 const buf=new ArrayBuffer(44+samples.length*2),v=new DataView(buf)
 for(const [p,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let n=0;n<s.length;n++)v.setUint8(p+n,s.charCodeAt(n))
 for(const [p,n] of [[4,buf.byteLength-8],[16,16],[24,hz],[28,hz*2],[40,buf.byteLength-44]])v.setUint32(p,n,true)
 for(const [p,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(p,n,true)
 samples.forEach((v0,j)=>v.setInt16(44+j*2,clamp38(Math.round(v0*32768),-32768,32767),true))
 return new Blob([buf],{type:'audio/wav'})
}
function mix38(samples,hz,p){
 let peak=0,loud=0,frames=[],step=Math.round(hz/100)
 for(let i=0;i<samples.length;i+=step){let sum=0;for(let j=i;j<Math.min(i+step,samples.length);j++){peak=Math.max(peak,Math.abs(samples[j]));sum+=samples[j]**2}frames.push(sum/step);loud=Math.max(loud,sum/step)}
 if(peak<.00005)throw Error('Signal silencieux. Vérifie le micro.')
 let active=frames.filter(x=>x>loud*.003),rms=10*Math.log10(active.reduce((a,b)=>a+b,0)/active.length)
 let gain=Math.min(-1-20*Math.log10(peak),clamp38(p.auto?p.target-rms:p.gain,-12,30))
 let lo=0,hi=frames.length
 if(p.trim){while(frames[lo]<loud*.0001)lo++;while(frames[hi-1]<loud*.0001)hi--;lo=Math.max(0,lo-15);hi+=15}
 const out=samples.slice(lo*step,hi*step).map(x=>x*10**(gain/20));return {gain,peak,rms,out,blob:wav38(out,hz)}
}
async function fromCard38(){
 if(!leave38())return
 await task38(async()=>{
  let a=data(target38),r=await fetch(photo38?img(target38):a.audio,{cache:'no-store'})
  if(!r.ok)throw Error('Média de la fiche inaccessible')
  let blob=await r.blob()
  if(!photo38&&!blob.type.includes('wav'))throw Error('Utilise un WAV pour le Studio.')
  if(!photo38)return decode39(blob,a.name+' · fiche')
  stage38(blob,a.name+' · fiche',a.alt||'',a.credit||'')
 })
}
async function remix38(key){
 if(!leave38())return
 await task38(async()=>{
  let r=await fetch(url+'?version='+key,{cache:'no-store'})
  if(!r.ok)throw Error('Prise inaccessible')
  await decode39(await r.blob(),data(target38).name+' · retravail')
 })
}
function refreshMix38(){compare39()}
function release38(){
 const r=rec38;if(!r)return
 clearTimeout(r.timer);r.stream?.getTracks().forEach(t=>t.stop());r.ctx?.close().catch(()=>{});rec38=null;window.mediaDirty=!!local38||!!wizard39;$('#record38').textContent='🎙️ Enregistrer';$('#record38').classList.remove('record39');if($('#measure39')){$('#measure39').textContent='Démarrer la mesure';$('#measure39').classList.remove('record39')}
}
async function record38(cal){
 if(rec38){if(rec38.node&&!rec38.stopping){rec38.stopping=true;rec38.node.port.postMessage('stop')}return}
 if(!cal&&!leave38())return
 if(cal&&!wizard39)return
 lab.querySelectorAll('audio').forEach(player=>player.pause())
 let r=rec38={};window.mediaDirty=true
 try{
  r.ctx=new AudioContext({sampleRate:48000});await r.ctx.resume()
  r.stream=await navigator.mediaDevices.getUserMedia({audio:{...(device38?{deviceId:{exact:device38}}:{}),autoGainControl:false,noiseSuppression:false,echoCancellation:false,channelCount:1}})
  await r.ctx.audioWorklet.addModule('micro14.js?v=039b011')
  let node=r.node=new AudioWorkletNode(r.ctx,'micro-david'),chunks=[],n=0,hz=r.ctx.sampleRate
  node.port.onmessage=e=>{
   if(rec38!==r)return
   if(e.data){chunks.push(e.data);n+=e.data.length;$('#level38').textContent=(n/hz).toFixed(1)+' s · '+hz+' Hz';$('#meter38').value=e.data.reduce((a,x)=>Math.max(a,Math.abs(x)),0);return}
   release38()
   try{
    let samples=new Float32Array(n),off=0;for(let c of chunks){samples.set(c,off);off+=c.length}
    if(n<hz/5)throw Error('Prise trop courte.')
    if(cal){measure39(samples,hz);return}
    prepare39(samples,hz)
   }catch(err){if(!cal)free38();info38(err.message)}
  }
  r.ctx.createMediaStreamSource(r.stream).connect(node);node.connect(r.ctx.destination)
  const stop=cal?$('#measure39'):$('#record38');stop.textContent='⏹ Arrêter';stop.classList.add('record39')
  info38(cal?(wizard39.stage?phrase39:'Silence · 3 secondes'):'Enregistrement en cours · limite 55 s')
  r.timer=setTimeout(()=>{if(rec38===r)record38(cal)},cal&&wizard39.stage===0?3250:55000)
 }catch(e){release38();info38(e.message+' · Vérifie le micro et les permissions.')}
}
async function legacy38(){
 if(!leave38())return
 await task38(async()=>{
  const path=url+'?archive='
  const r=await request(path+(photo38?'images':'sons'))
  archive38=r.items.map(it=>({...it,url:path+encodeURIComponent(it.hash)}))
  $('#archives38').innerHTML='<input type=search id=old38 placeholder="Filtrer les archives" oninput="filterOld38()"><div id=oldList38></div>';$('#old38').value=data(target38).name;filterOld38();info38('Archives · efface le filtre pour tout voir')
 })
}
function filterOld38(){
 let t=norm($('#old38').value)
 $('#oldList38').innerHTML=archive38.map((r,j)=>norm(r.title+' '+(r.alt||'')).includes(t)?'<div class=box>'+esc(r.title)+(r.chosen?' ★':'')+(photo38?'<img loading=lazy src="'+esc(r.url)+'">':'<audio controls preload=none src="'+esc(r.url)+'"></audio>')+'<button onclick="importOld38('+j+')">Préparer la copie</button></div>':'').join('')||'Aucune correspondance.'
}
async function importOld38(j){
 if(!leave38())return
 await task38(async()=>{let a=archive38[j],r=await fetch(a.url,{cache:'no-store'});if(!r.ok)throw Error('Archive indisponible · '+r.status);if(!photo38)return decode39(await r.blob(),a.title);stage38(await r.blob(),a.title.slice(0,180),a.alt,a.credit)})
}
const decoder17=new TextDecoder('utf-8',{fatal:true})
const table17=Uint32Array.from({length:256},(_,c)=>{
 for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1
 return c>>>0
})
function crc17(a){
 let c=0xffffffff
 for(const x of a)c=table17[(c^x)&255]^(c>>>8)
 return (c^0xffffffff)>>>0
}
function need17(ok,why='Archive incomplète ou incompatible.'){if(!ok)throw Error(why)}
async function zip17(file){
 need17(file.size>=22&&file.size<=180000000,'Choisis un ZIP Galerie de 180 Mo maximum.')
 const bytes=new Uint8Array(await file.arrayBuffer()),d=new DataView(bytes.buffer)
 const u=i=>d.getUint32(i,true),w=i=>d.getUint16(i,true)
 let end=bytes.length-22
 while(end>=Math.max(0,bytes.length-65557)&&(u(end)!==0x06054b50||end+22+w(end+20)!==bytes.length))end--
 need17(end>=0&&u(end)===0x06054b50&&u(end+4)===0&&w(end+8)===w(end+10))
 const count=w(end+10),start=u(end+16),entries=new Map()
 need17(count>=2&&count<=101&&start+u(end+12)===end,'Archive attendue · 1 à 100 PNG et Textes-alternatifs.txt.')
 let pos=start,total=0
 for(let k=0;k<count;k++){
  need17(pos+46<=end&&u(pos)===0x02014b50)
  const flags=w(pos+8),method=w(pos+10),crc=u(pos+16),packed=u(pos+20),size=u(pos+24),n=w(pos+28),offset=u(pos+42)
  const name=decoder17.decode(bytes.subarray(pos+46,pos+46+n))
  need17(/^(galerie\.json|Textes-alternatifs\.txt|[a-zA-Z0-9_-]+\.png)$/.test(name)&&!entries.has(name),'Noms simples et uniques attendus à la racine du ZIP.')
  need17(!(flags&~0x80e)&&[0,8].includes(method)&&w(pos+34)===0,'Utilise un ZIP standard sans mot de passe.')
  need17(offset+30<=start&&u(offset)===0x04034b50&&w(offset+6)===flags&&w(offset+8)===method&&w(offset+26)===n&&decoder17.decode(bytes.subarray(offset+30,offset+30+n))===name)
  const begin=offset+30+n+w(offset+28)
  total+=size
  need17(size>0&&size<=(!name.endsWith('.png')?200000:12000000)&&total<=180000000&&begin+packed<=start,'Taille de fichier non admise.')
  entries.set(name,async()=>{
   let raw=bytes.subarray(begin,begin+packed)
   if(method===8){
    const reader=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
    raw=new Uint8Array(size);let p=0
    try{
     for(;;){
      const {done,value}=await reader.read()
      if(done)break
      need17(p+value.length<=size);raw.set(value,p);p+=value.length
     }
     need17(p===size)
    }finally{await reader.cancel().catch(()=>{})}
   }
   need17(raw.length===size&&crc17(raw)===crc,'Fichier endommagé · '+name)
   return raw
  })
  pos+=46+n+w(pos+30)+w(pos+32)
 }
 if(entries.has('galerie.json')){
  need17(pos===end)
  const m=JSON.parse(decoder17.decode(await entries.get('galerie.json')()))
  if(m.format==='TQG-038'){
   need17(Array.isArray(m.images)&&m.images.length===count-1&&typeof m.auteur==='string'&&typeof m.source==='string')
   const used=new Set()
   const rows=m.images.map(meta=>{
    const {motId:key,fichier:name,alt}=meta
    need17(Number.isSafeInteger(key)&&key>0&&typeof alt==='string'&&name.endsWith('.png')&&entries.has(name)&&!used.has(name))
    used.add(name);return {meta,key,name,alt,read:entries.get(name)}
   })
   return {rows,author:m.auteur,origin:m.source}
  }
  need17(['TQG-019','TQG-020'].includes(m.format)&&m.style==='Jouet 3D'&&Array.isArray(m.images)&&m.images.length===count-1&&typeof m.auteur==='string'&&typeof m.source==='string','Manifeste incompatible.')
  const names=new Set(),codes=new Set(),scenes=new Map()
  const rows=m.images.map(meta=>{
   const {code,fichier:name,alt,scene}=meta
   need17(['code','fichier','mot','sens','description','genre','scene','alt','reponse','exemple','sha256'].every(k=>typeof meta[k]==='string'&&meta[k].trim()&&meta[k]===meta[k].trim()&&new TextEncoder().encode(meta[k]).length<=800))
   need17(/^[0-9]{2}\.[0-9]{2}-[0-9]{2}[A-Z]$/.test(code)&&['M','F'].includes(meta.genre)&&(meta.genre==='M'?['le','un']:['la','une']).some(a=>meta.reponse===a+' '+meta.mot),'Repère ou déterminant incorrect.')
   need17(!codes.has(code)&&!names.has(name)&&name.endsWith('.png')&&entries.has(name),'Image ou identifiant en double ou absent.')
   const sc=code.slice(0,-1);need17(!scenes.has(sc)||scenes.get(sc)===scene)
   scenes.set(sc,scene);names.add(name);codes.add(code)
   return {meta,key:code,name,alt,read:entries.get(name)}
  })
  return {rows,author:m.auteur,origin:m.source}
 }

 need17(pos===end&&entries.has('Textes-alternatifs.txt'),'Textes-alternatifs.txt manquant.')
 const text=decoder17.decode(await entries.get('Textes-alternatifs.txt')()).replace(/\r\n?/g,'\n')
 const author=text.match(/^Crédit suggéré — (.+)$/m)?.[1].trim(),origin=text.match(/^Provenance — (.+)$/m)?.[1].trim()
 need17(author&&origin,'Crédit ou provenance manquants.')
 const rows=[],used=new Set()
 for(const m of text.matchAll(/^(p(?:0|[1-9]\d{0,5})) · ([\w-]+\.png)\n([^\n]+)$/gm)){
  const [,key,name,alt]=m
  need17(entries.has(name)&&!used.has(name)&&!used.has(key)&&alt.trim(),'Correspondance absente ou répétée · '+key)
  used.add(name);used.add(key)
  rows.push({key,name,alt:alt.trim(),read:entries.get(name)})
 }
 need17(rows.length===count-1,'Il faut une correspondance et un texte alternatif pour chaque PNG.')
 return {author,origin,rows}
}
async function zipView38(file){
 if(!file||!leave38())return
 await task38(async()=>{
  let pack=await zip17(file)
  batch38=pack.rows.map(row=>{
   let match=D.senses.filter(s=>row.meta?.motId?+row.meta.motId===s.id:refs(s.id).some(f=>f.endsWith('/'+row.key+'.webp')))
   return {...row,credit:pack.author+' · '+pack.origin,suggest:match.length===1?match[0].id:''}
  })
  $('#batch38').innerHTML='<p>Vérifie chaque destination. Les lignes sans fiche seront ignorées. Aucune sélection automatique après le dépôt.</p>'+batch38.map((r,j)=>'<label>'+esc(r.name)+' · '+esc(r.alt)+'<select id="zip'+j+'"><option value="">Ignorer</option>'+D.senses.map(s=>'<option value="'+s.id+'" '+(r.suggest===s.id?'selected':'')+'>'+code('MOT',s.id)+' · '+esc(s.forme+' · '+s.libelle)+'</option>').join('')+'</select></label>').join('')+'<button onclick="sendZip38()">Déposer les propositions</button>'
  info38(batch38.length+' images à vérifier')
 })
}
async function sendZip38(){
 const jobs=batch38.map((r,j)=>({...r,i:+$('#zip'+j).value,j})).filter(r=>r.i)
 if(!leave38()||!jobs.length||!confirm('Déposer '+jobs.length+' images sur les fiches indiquées ?'))return
 await task38(async()=>{
  let n=0
  for(const r of jobs){
   let buf=await r.read()
   if(r.meta?.sha256){
    let hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buf))].map(x=>x.toString(16).padStart(2,'0')).join('')
    need17(hash===r.meta.sha256.toLowerCase(),'Empreinte invalide · '+r.name)
   }
   await send38('add',{title:r.name,alt:r.alt,credit:r.credit,src:await read38(new Blob([buf],{type:'image/png'}))},r.i)
   $('#zip'+r.j).value='';info38(++n+' / '+jobs.length+' traitées')
  }
  desk38();state37();info38(n+' images traitées · les doublons sont réutilisés')
 })
}
start()
