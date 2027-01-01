const levels63={
 books:['Bibliothèque','', '▥'],group:['Groupe','GRP','▦'],book:['Collection','COL','▤'],
 step:['Étape','ETP','⚑'],card:['Carte','CAR','▣'],sense:['Fiche','MOT','✦']
}
function mark63(t,i){
 const [name,prefix,icon]=levels63[t]
 return '<span class="mark63" data-kind="'+t+'"><b aria-hidden="true">'+icon+'</b> '+name+(i?' · '+code(prefix,+i):'')+'</span>'
}
function trail63(db,t,i){
 const path=[['books',0,'Bibliothèque']]
 const step=t==='step'&&db.steps.find(x=>x.id==i)
 const book=db.books.find(x=>x.id==(step?step.collection_id:t==='book'?i:-1))
 const group=db.groups.find(x=>x.id==(book?book.groupe_id:t==='group'?i:-1))
 if(group)path.push(['group',group.id,group.titre])
 else if(book)path.push(['group',0,'Sans groupe'])
 if(book)path.push(['book',book.id,book.titre])
 if(step)path.push(['step',step.id,step.titre])
 if(t==='sense'){
  path.push(['sense',0,'Dictionnaire'])
  const s=db.senses.find(x=>x.id==i)
  if(s)path.push(['sense',i,s.forme])
 }
 if(path.length===1)return ''
 return '<div class="trail63" role="navigation" aria-label="Fil d’Ariane">'+path.map(([kind,n,title],k)=>{
  const label=esc(title)+(n?' <small>'+code(levels63[kind][1],n)+'</small>':'')
  const attr='data-kind="'+kind+'"'
  if(!n&&kind==='group')return '<span '+attr+'>'+label+'</span>'
  return '<a '+attr+(k===path.length-1?' aria-current="page"':'')+' href="#edition/'+(n?kind+'/'+n:kind==='sense'?'lex':'books')+'">'+label+'</a>'
 }).join('<b aria-hidden="true">›</b>')+'</div>'
}
function count63(n,one,many=one+'s'){return n+' '+(n===1?one:many)}
function theme63(t){
 document.body.dataset.kind=t
}

document.addEventListener('DOMContentLoaded',()=>{
 const head=document.querySelector('header')
 if(head&&window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--bar63',head.offsetHeight+'px')).observe(head)
})
