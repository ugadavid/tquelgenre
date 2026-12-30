// TQG-PED-039 · traitements locaux. Les dépôts utilisent exclusivement l’API privée 038a.
const phrase39="Putain, c'est encore ce foutu siphon qui fuit !"
let wizard39=null,folder39=null,archives39=[],links39=[]
function graph39(a,color){
 const n=360,step=Math.max(1,Math.ceil(a.length/n));let d=''
 for(let i=0;i<a.length;i+=step){
  let p=0;for(let j=i;j<Math.min(i+step,a.length);j++)p=Math.max(p,Math.abs(a[j]))
  let h=Math.min(43,43*p).toFixed(2)
  d+='M'+Math.floor(i/step)+' '+(45-h)+'v'+2*h
 }
 return '<svg viewBox="0 0 360 90" preserveAspectRatio="none" aria-label="Amplitude à échelle fixe" role="img"><path stroke="#dbd6eb" d="M0 45H360"/><path stroke="'+color+'" d="'+d+'"/></svg>'
}
function pair39(samples,hz,original,m){
 return '<div class=compare39>'+[[samples,original,'Original','#8351e8'],[m.out,m.blob,'Optimisé','#099d91']].map(([a,b,label,c])=>{
 let src=temp38(b)
 return '<div><b style="color:'+c+'">'+label+'</b><small>'+(a.length/hz).toFixed(2)+' s · '+(label==='Original'?'source':m.gain.toFixed(1)+' dB')+'</small>'+graph39(a,c)+'<audio controls src="'+src+'"></audio><a href="'+src+'" download="TQG-'+target38+'-'+label+'.wav">↓ WAV</a></div>'
 }).join('')+'</div>'
}
function compare39(){
 if(!local38?.samples)return
 const {samples,hz,original}=local38,m=mix38(samples,hz,settings38()),mode=$('#store38').value
 let title=$('#title38')?.value||local38.title||data(target38).name+' · '+slot38
 free38();local38={samples,hz,original,title,blob:mode==='raw'?original:m.blob,mode};window.mediaDirty=true
 $('#preview38').innerHTML='<div class=studio39><h3>Compare ta prise</h3>'+pair39(samples,hz,original,m)+'<label>Titre<input id=title38 maxlength=155 value="'+esc(title.slice(0,155))+'"></label><p>'+esc($('#store38').selectedOptions[0].textContent)+'</p><div class=row><button class=primary onclick="deposit38()">Déposer dans la bibliothèque</button><button onclick="free38();desk38();info38(\'Prise abandonnée\')">Abandonner</button></div></div>'
 $('#level38').textContent=hz+' Hz · crête '+(20*Math.log10(m.peak)).toFixed(1)+' dBFS · voix '+m.rms.toFixed(1)+' dBFS'+(m.peak>=.999?' · entrée saturée':'')
}
function prepare39(samples,hz,original=wav38(samples,hz),title=''){
 if(!samples.length||samples.length>60*hz||original.size>6000000)throw Error('Prise vide, supérieure à 60 secondes ou à 6 Mo.')
 local38={samples,hz,original,title}
 try{compare39();info38('Comparaison locale · aucun dépôt effectué');$('#preview38').scrollIntoView({block:'nearest'})}catch(e){free38();throw e}
}
async function decode39(blob,title){
 if(blob.size>6000000)throw Error('6 Mo maximum par WAV.')
 const buf=await blob.arrayBuffer(),tag=i=>String.fromCharCode(...new Uint8Array(buf,i,4))
 if(buf.byteLength<44||tag(0)!=='RIFF'||tag(8)!=='WAVE')throw Error('Choisis un WAV valide.')
 const ctx=new AudioContext({sampleRate:48000})
 try{
  const b=await ctx.decodeAudioData(buf)
  if(b.duration>60)throw Error('60 secondes maximum.')
  const mono=new Float32Array(b.length)
  for(let k=0;k<b.numberOfChannels;k++){let c=b.getChannelData(k);for(let j=0;j<c.length;j++)mono[j]+=c[j]/b.numberOfChannels}
  prepare39(mono,b.sampleRate,blob,title)
 }finally{await ctx.close()}
}
function apply39(p){
 $('#auto38').checked=p.auto;$('#gain38').value=p.gain;$('#rms38').value=p.target;$('#trim38').checked=p.trim;compare39()
}
function keep39(p){
 try{localStorage.setItem('tqg38.mic.'+device38,JSON.stringify(p));return true}catch{return false}
}
function forget39(){
 if(!confirm('Réinitialiser le profil de ce micro dans la 039 ?'))return
 let p={auto:true,target:-20,gain:0,trim:false}
 apply39(p);info38(keep39(p)?'Profil réinitialisé.':'Réinitialisation limitée à la séance.')
}
function cancel39(){
 wizard39=null;free38()
 if($('#cal39'))$('#cal39').innerHTML=''
 if($('#normal39'))$('#normal39').hidden=false
 if($('#record38'))$('#record38').hidden=false
}
function start39(quick=false){
 if(!leave38())return
 wizard39={stage:quick?1:0,quick};window.mediaDirty=true
 $('#normal39').hidden=true;$('#record38').hidden=true;step39()
}
function step39(){
 const c=wizard39,done=c.stage===3
 let heading=done?'Écoute de contrôle':c.quick?'Test rapide':['1 / 3 · Silence pendant 3 secondes','2 / 3 · Voix naturelle','3 / 3 · Voix énergique'][c.stage]
 $('#cal39').innerHTML='<div class=wizard39><h2>'+heading+'</h2>'+(c.stage?'<p>'+esc(phrase39)+'</p>':'<p>Reste à ta distance habituelle du micro. La mesure s’arrête toute seule.</p>')+(done?c.report:'<button class=primary id=measure39 onclick="record38(true)">Démarrer la mesure</button>')+' <button onclick="if(!rec38){cancel39();info38(\'Assistant fermé\')}">'+(done&&c.quick?'Terminer':'Annuler')+'</button></div>'
 info38('Assistant local · aucune prise ne sera déposée')
}
function measure39(samples,hz){
 const c=wizard39
 if(!c)return
 if(samples.length<(c.stage?.5:2.9)*hz)throw Error('Mesure trop courte. Recommence.')
 if(!c.stage){
  c.noise=10*Math.log10(Math.max(1e-12,samples.reduce((n,x)=>n+x*x,0)/samples.length));c.stage=1;step39();return
 }
 let p=profile38(),v=mix38(samples,hz,settings38())
 if(v.peak>.994)throw Error('Saturation possible. Baisse le niveau d’entrée puis recommence.')
 if(v.rms<Math.max(-75,(c.noise??p.noise??-120)+12))throw Error('Voix trop faible par rapport au bruit. Rapproche le micro.')
 if(c.stage===1&&!c.quick){c.voice={samples,hz,...v};c.stage=2;step39();return}
 let a=c.voice||{samples,hz,...v},gain=Math.floor(10*clamp38(Math.min(settings38().target-a.rms,-3-20*Math.log10(Math.max(v.peak,a.peak))),-12,30))/10
 c.profile={...settings38(),auto:false,gain,noise:c.noise,base:a.rms}
 let m=mix38(a.samples,a.hz,c.quick?settings38():c.profile),delta=a.rms-p.base
 let text=c.quick?(Number.isFinite(delta)?'Écart '+delta.toFixed(1)+' dB · '+(Math.abs(delta)>4?'Recalibration conseillée':'Niveau proche de la référence'):'Pas de référence mémorisée. Lance la calibration complète.'):'Bruit '+c.noise.toFixed(1)+' · voix '+a.rms.toFixed(1)+' · crête forte '+(20*Math.log10(v.peak)).toFixed(1)+' dBFS'
 c.report='<small>'+text+'</small>'+pair39(a.samples,a.hz,wav38(a.samples,a.hz),m)+(c.quick?'':'<button class=primary onclick="validate39()">Valider et mémoriser</button>')
 c.stage=3;step39()
}
function validate39(){let p=wizard39.profile;cancel39();apply39(p);info38(keep39(p)?'Profil mémorisé · gain '+p.gain+' dB':'Profil actif uniquement pour cette séance.')}
document.addEventListener('play',e=>{if(e.target.tagName==='AUDIO')document.querySelectorAll('audio').forEach(t=>{if(t!==e.target)t.pause()})},true)
async function digest39(blob){
 const bytes=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
}
async function dir39(change=false){
 if(!change&&folder39)return folder39
 if(!window.showDirectoryPicker)throw Error('Choix du dossier indisponible. Utilise Chrome ou Edge sur ZI en HTTPS.')
 folder39=await window.showDirectoryPicker({id:'tqg-archives',mode:'readwrite'})
 if($('#dir39'))$('#dir39').textContent=folder39.name
 return folder39
}
async function verified39(d,name,expected){
 let file=await (await d.getFileHandle(name)).getFile()
 if(await digest39(file)!==expected)throw Error('Copie ZI différente · opération interrompue.')
 return file
}
async function copy39(d,blob,expected,meta){
 if(await digest39(blob)!==expected)throw Error('Original différent de la référence.')
 const name='TQG-'+expected+'.wav'
 async function ensure(n,b,h){
  let handle
  try{handle=await d.getFileHandle(n)}catch(e){
   if(e.name!=='NotFoundError')throw e
   handle=await d.getFileHandle(n,{create:true})
   const w=await handle.createWritable()
   try{await w.write(b);await w.close()}catch(err){try{await w.abort()}catch{}throw err}
  }
  await verified39(d,n,h)
 }
 await ensure(name,blob,expected)
 const note=new Blob([JSON.stringify({file:name,source:expected,...meta},null,2)],{type:'application/json'})
 const h=await digest39(note)
 await ensure('TQG-'+expected+'-'+h.slice(0,16)+'.json',note,h)
 return verified39(d,name,expected)
}
function metadata39(){return {fiche:target38,cible:slot38,mot:data(target38).name,texte:slots38().find(r=>r[0]===slot38)?.[1]||'',profil:settings38()}}
async function zi38(blob){
 const dir=await dir39()
 await copy39(dir,blob,await digest39(blob),{...metadata39(),online:await digest39(local38.blob)})
}
async function archive39(key){
 if(local38||wizard39)return info38('Termine d’abord la prise ou la calibration.')
 await task38(async()=>{
  const r=raw.library.find(v=>v.id===key),d=await dir39()
  const res=await fetch(file38(r),{cache:'no-store'})
  if(!res.ok)throw Error('Version inaccessible · HTTP '+res.status)
  const blob=await res.blob()
  await copy39(d,blob,r.empreinte,{...metadata39(),version:key,titre:r.titre})
  const other=raw.library.find(v=>v.sens_id==target38&&v.cible===slot38&&v.id!==key&&pick38(v))
  if(!pick38(r)&&other&&confirm('Copie vérifiée sur ZI. Retirer cette version non retenue d’OVH ? La version retenue reste en ligne.')){
   await verified39(d,'TQG-'+r.empreinte+'.wav',r.empreinte)
   const ack=await send38('delete',{key})
   const fresh=await request(url)
   if(fresh.revision!==ack.revision||fresh.library.some(v=>v.id===key)||!fresh.library.some(v=>v.id===other.id&&pick38(v)))throw Error('Retrait non confirmé. Copie ZI vérifiée.')
   init(fresh);desk38();info38(ack.clean===false?'Copie ZI vérifiée · fichier privé non effacé':'Copie ZI vérifiée · version retirée, choix conservé')
  }else info38('Copie vérifiée sur ZI · version conservée sur OVH')
 })
}
function clearLinks39(){links39.forEach(u=>URL.revokeObjectURL(u));links39=[];archives39=[]}
async function browse39(change=false){
 await task38(async()=>{
  const d=await dir39(change);clearLinks39()
  let rows=[]
  for await(const [name,h] of d.entries()){
   if(h.kind!=='file'||!/^TQG-[0-9a-f]{64}-[0-9a-f]{16}\.json$/.test(name))continue
   const f=await h.getFile();if(f.size>100000)continue
   try{
    const meta=JSON.parse(await f.text())
    if(meta.fiche!==target38||meta.cible!==slot38||name!=='TQG-'+meta.source+'-'+(await digest39(f)).slice(0,16)+'.json')continue
    rows.push({name:'TQG-'+meta.source+'.wav',title:meta.titre||meta.texte,source:meta.source})
   }catch{}
  }
  archives39=rows
  $('#archive39').innerHTML=rows.map((r,j)=>'<button onclick="listen39('+j+')">▶ '+esc(r.title)+' · '+r.source.slice(0,10)+'</button>').join(' ')||'Aucune archive 039 pour cette cible. Choisis un WAV pour écouter les anciennes prises.'
  info38(rows.length+' archives locales · '+d.name)
 })
}
function playFile39(file){
 let src=URL.createObjectURL(file);links39.push(src)
 $('#player39').innerHTML='<audio controls autoplay src="'+src+'"></audio>'
}
async function listen39(j){await task38(async()=>{let r=archives39[j];playFile39(await verified39(folder39,r.name,r.source));info38('Lecture depuis ZI · empreinte vérifiée')})}
function ziPanel39(){
 return `<details class=studio39><summary>📁 Mes archives ZI · <span id=dir39>${esc(folder39?.name||'Choisir un dossier')}</span></summary>
 <div class=row><button onclick="browse39(true)">Choisir le dossier</button><button onclick="browse39()">Retrouver les prises</button></div>
 <div id=archive39></div><label>Écouter un ancien WAV de ZI sans le déposer<input type=file accept=".wav" onchange="if(this.files[0])playFile39(this.files[0])"></label><div id=player39></div></details>`
}
