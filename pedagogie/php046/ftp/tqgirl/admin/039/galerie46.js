'use strict'
let card46=0,selected46=0,files46=[],running46=false
const caption46=u=>[words[u.sens_id]?.forme||D.needs.find(n=>n.id==u.besoin_id)?.forme,book(u).titre,steps[u.etape_id].titre,'#'+u.id].join(' · ')
const related46=n=>D.uses.filter(u=>u.image_id==n)
const links46=rows=>rows.map(u=>`<button class="row box" onclick="gallery46(${u.id})">${pic(u.sens_id,u)}${esc(caption46(u))} · ${u.image_id?'Changer':'Illustrer'}</button>`).join('')+'<button onclick="work38(true)">Toute la Galerie</button>'
function gallery46(n=0){
 if(busy||running46||Object.keys(dirty).length)return notify('Enregistre ou annule les corrections en cours.')
 clearLinks39();card46=+n;selected46=D.uses.find(u=>u.id==n)?.image_id||0
 lab.innerHTML=`<style>
 #g46{display:grid;grid-template-columns: minmax(0,1.5fr) minmax(280px,1fr);gap:18px;padding:14px}
 #g46 img{width:100%;height:100px;object-fit:contain;border-radius:12px;background:#f6f5ff}
 #g46 button{white-space:normal;height:auto;overflow-wrap:anywhere}
 #g46 input,#g46 select{max-width:100%;min-width:0}
 #grid46{display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:10px;max-height:54vh;overflow:auto;padding:5px}
 #grid46 button{display:block;text-align:left;padding:9px}
 #grid46 [aria-pressed=true]{outline:3px solid #795bea}
 #detail46{overflow-wrap:anywhere;max-height:74vh;overflow:auto}
 #detail46 img{height:175px}
 #detail46 label,#detail46 button{display:block;margin:10px 0}
 @media(max-width:740px){#g46{grid-template-columns:100%}#grid46{max-height:31vh}}
 </style><div class=top38><div class=row><button onclick="exit38()">← Retour</button><h2 class=grow>🖼️ Galerie</h2><button onclick="work38(false)">🎙️ Studio</button><button onclick="audit46()">Vérifier les fichiers</button></div><div role=status id=notice38>Choisis une carte puis une illustration. Les imports restent libres jusqu’au rattachement.</div></div>
 <div id=g46><div><div class=row><b>Carte cible</b><select id=filter46 onchange="options46()"><option>Toutes</option><option>Avec image</option><option>Sans image</option></select></div>
 <input type=search placeholder="Mot, collection, étape ou numéro" aria-label="Filtrer les cartes" id=q46 oninput="options46()">
 <select aria-label="Carte cible" id=cards46 onchange="choose46(+this.value)"></select>
 <details class=box><summary>Importer une image ou un ZIP TQG</summary><input type=file accept=".png,.jpg,.jpeg,.webp,.zip" onchange="import46(this.files[0])"><button onclick="archives46()">Archives 011</button><div id=old46></div></details>
 <div class=row><input class=grow type=search id=search46 placeholder="Image, mot ou crédit" oninput="grid46(true)"><label><input id=free46 type=checkbox onchange="grid46()"> Inutilisées</label></div><p id=total46></p><div id=grid46></div></div><div id=detail46 class=box></div></div>`
 if(!lab.open)lab.showModal()
 options46()
}
function options46(){
 let f=$('#filter46').selectedIndex,t=norm($('#q46').value)
 const rows=D.uses.filter(u=>(!f||!!u.image_id===(f===1))&&norm(caption46(u)).includes(t))
 $('#cards46').innerHTML='<option value=0>Choisir une carte · '+rows.length+'</option>'+rows.map(u=>`<option value="${u.id}" ${u.id===card46?'selected':''}>${esc(caption46(u))}</option>`).join('')
 card46=+$('#cards46').value;grid46()
}
function choose46(n){card46=n;selected46=D.uses.find(u=>u.id===n)?.image_id||0;grid46()}
function grid46(filtering=false){
 let t=norm($('#search46').value),free=$('#free46').checked
 let map=new Map()
 for(const u of D.uses)if(u.image_id){if(!map.has(u.image_id))map.set(u.image_id,[]);map.get(u.image_id).push(u)}
 const rows=D.illustrations.filter(i=>!(free&&map.has(i.id))&&(!t||norm([i.fichier,i.texte_alt,i.credit,...(map.get(i.id)||[]).map(caption46)].join(' ')).includes(t)))
 $('#total46').textContent=rows.length+' / '+D.illustrations.length+' illustrations'
 $('#grid46').innerHTML=rows.map(i=>`<button aria-pressed="${selected46===i.id}" onclick="selected46=${i.id};grid46()"><img loading=lazy alt="${esc(i.texte_alt)}" src="${url}?img=${i.id}"><b>${esc(i.fichier.split('/').pop())}</b><br>${map.get(i.id)?.length||0} carte(s)</button>`).join('')
 if(!filtering)detail46()
}
function detail46(){
 let i=D.illustrations.find(r=>r.id===selected46),u=D.uses.find(x=>x.id===card46),list=i?related46(i.id):[]
 target38=u?.sens_id||id||D.senses[0]?.id
 $('#detail46').innerHTML=(u?`<div class=mint><b>${esc(caption46(u))}</b><br>${u.image_id?'Image actuelle nº '+u.image_id:'Sans image'}${u.image_id?'<button onclick="act46(\'detach\')">Détacher de cette carte</button>':''}</div>`:'')+(i?`
 <img alt="${esc(i.texte_alt)}" src="${url}?img=${i.id}"><b> nº ${i.id} · ${esc(i.fichier)}</b>
 ${u&&u.image_id!==i.id?`<button class=primary onclick="act46('attach')">${u.image_id?'Remplacer l’image de':'Illustrer'} cette carte</button>`:''}
 <label>Texte alternatif · 100<input id=alt46 maxlength=100 value="${esc(i.texte_alt)}"></label>
 <label>Crédit · 126<input id=credit46 maxlength=126 value="${esc(i.credit)}"></label>
 <button onclick="act46('edit')">Enregistrer pour toutes les cartes (${list.length})</button>
 ${list.map(x=>`<button onclick="gallery46(${x.id})">${esc(caption46(x))}</button>`).join('')||'<button onclick="act46(\'delete\')">Supprimer le fichier inutilisé</button>'}`:'Sélectionne une image.')
}
async function audit46(){
 try{let a=await request(url+'?check46');info38(a.total+' fichiers contrôlés · '+a.absentes.length+' absents ou illisibles '+a.absentes.join(', '))}catch(e){if(lab.open)info38(e.message)}
}
async function save46(galerie,fields={}){
 let r=await request(url,{revision:raw.revision,galerie,image:selected46,carte:card46,...fields})
 raw.revision=r.revision
 if(galerie==='import')selected46=r.dest
 if(r.reste)throw Error('Fichier à retirer manuellement · '+r.reste)
}
async function job46(fn){
 if(running46)return
 window.mediaDirty=waiting38=running46=true;$('#g46').inert=true;info38('En cours…')
 let msg='Enregistré'
 try{await fn()}catch(e){msg=e.message}
 try{init(await request(url));$('#filter46').selectedIndex=0;options46();draw();show()}catch(e){msg+=' · Actualise la page · '+e.message}
 window.mediaDirty=waiting38=running46=false;$('#g46').inert=false;info38(msg)
}
function act46(op){
 if(op!=='edit'&&!confirm(({attach:'Appliquer cette image à la carte nº '+card46+' ?',detach:'Retirer l’image de cette carte ? Elle ne sera plus jouable.',delete:'Supprimer définitivement cette illustration et son fichier privé ?'})[op]))return
 return job46(()=>save46(op,op==='edit'?{alt:$('#alt46').value,credit:$('#credit46').value}:{}))
}
async function send46(blob,name,alt='',credit=''){
 if(blob.size>6000000||[...alt].length>100||[...credit].length>126)throw Error('Limite dépassée · '+name)
 await save46('import',{nom:name.replace(/\.[^.]+$/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,''),alt,credit,base64:(await read38(blob)).split(',')[1]})
}
function import46(f){
 if(!f)return
 return job46(async()=>{
  if(!/\.zip$/i.test(f.name))return send46(f,f.name)
  let p=await zip17(f)
  if(!confirm('Importer '+p.rows.length+' images sans modifier les cartes ?'))return
  let done=0
  try{for(let r of p.rows){
   let buf=await r.read()
   if(r.meta?.sha256){
    let h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buf))].map(x=>x.toString(16).padStart(2,'0')).join('')
    need17(h===r.meta.sha256.toLowerCase(),'Empreinte invalide · '+r.name)
   }
   await send46(new Blob([buf]),r.name,r.alt||'',p.author||'');info38(++done+' / '+p.rows.length)
  }}catch(e){throw Error(done+' déjà importées · '+e.message)}
 })
}
async function archives46(){
 try{
 files46=(await request(url+'?archive=images')).items
 $('#old46').innerHTML=files46.map((f,j)=>`<button onclick="copy46(${j})"><img loading=lazy src="${url}?archive=${encodeURIComponent(f.hash)}" alt="">Copier · ${esc(f.title)}</button>`).join('')
 }catch(e){if(lab.open)info38(e.message)}
}
function copy46(j){return job46(async()=>{let a=files46[j],r=await fetch(url+'?archive='+encodeURIComponent(a.hash));if(!r.ok)throw Error('Archive indisponible');await send46(await r.blob(),a.title,a.alt||'',a.credit||'')})}
