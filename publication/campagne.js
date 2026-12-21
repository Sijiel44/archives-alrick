;(()=>{
  if(window.alrickDesk)return
  window.alrickDesk=true
  const root=new URL('.',document.currentScript.src)
  const href=(s,episode=false)=>new URL(s+'.html'+(episode?'?lecture=0':''),root).href
  const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/œ/g,'oe').replace(/[^\p{L}\d]+/gu,' ').trim()
  const get=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}}
  const put=(key,val)=>{try{localStorage.setItem(key,JSON.stringify(val))}catch{}}
  const valid=s=>typeof s==='string'&&/^[\p{L}\d_-]+(?:\/[\p{L}\d_-]+)*$/u.test(s)
  const add=(parent,tag,label)=>{
    const el=document.createElement(tag)
    el.textContent=label
    parent.append(el)
    return el
  }
  function init(){
    const slug=document.body.dataset.slug
    const title=document.querySelector('.archive-intro h1')?.textContent
    document.documentElement.classList.add('or-ready')
    const history=get('orin.recent',[])
    if(title&&Array.isArray(history)&&valid(slug)&&!['bibliotheque','odyssee/index'].includes(slug))
      put('orin.recent',[{slug,title},...history.filter(x=>x?.slug!==slug)].slice(0,5))
    const host=document.querySelector('[data-or-history]')
    if(host&&Array.isArray(history)){
      host.replaceChildren()
      for(const x of history.filter(x=>valid(x?.slug)).slice(0,3)){
        if(!host.childElementCount)add(host,'small','Consultés récemment')
        const a=add(host,'a',x.title)
        a.href=href(x.slug)
      }
    }
    const book=document.querySelector('[data-or-book]'),v=get('alrick.lecture.v1',null)
    if(book&&valid(v?.slug)&&Number.isInteger(v.n)){
      book.href=href(v.slug)+'?lecture='+v.n
      book.textContent='Continuer ma lecture'
    }
    const duplicate=document.querySelector('article .markdown-preview-view > h1')
    if(duplicate&&duplicate.textContent.trim()===title?.trim())duplicate.hidden=true
    const bar=document.querySelector('.archive-intro')
    if(bar&&!bar.querySelector('.or-actions')){
      const row=add(bar,'div','')
      row.className='or-actions'
      add(row,'button','Recherche  /').dataset.orSearch=''
      const resume=add(row,'a','Reprendre la partie')
      resume.href=href('jdr-alrick/cb47-reprise')
      const copy=add(row,'button','Copier la référence')
      copy.onclick=async()=>{
        const meta=bar.querySelector('.document-meta')?.innerText||''
        const ref=[title,meta.trim().replace(/\s*\n\s*/g,' · '),location.href].filter(Boolean).join('\n')
        try{await navigator.clipboard.writeText(ref);copy.textContent='Référence copiée'}
        catch{window.prompt('Copier la référence',ref)}
      }
    }
    if(slug==='a-propos'){
      const q=document.querySelector('article blockquote')
      if(q&&!q.querySelector('button')){
        const s=q.innerText+'\n'+[...q.querySelectorAll('a')].map(a=>a.href).join('\n')
        const btn=add(q,'button','Copier le prompt de reprise')
        btn.dataset.orCopy=''
        btn.onclick=async()=>{try{await navigator.clipboard.writeText(s);btn.textContent='Prompt copié'}catch{window.prompt('Prompt',s)}}
      }
    }
  }
  let data,pending,query='',filter=''
  const categories={personnages:'Personnages',lieux:'Lieux',chroniques:'Récits', 'jdr-alrick':'Séances et continuité',groupes:'Groupes',objets:'Objets',mj:'Dossiers MJ'}
  async function openDesk(){
    if(document.querySelector('.or-dialog'))return
    const dialog=add(document.body,'dialog','')
    dialog.className='or-dialog'
    dialog.setAttribute('aria-label','Recherche dans les Archives')
    const top=add(dialog,'div','')
    const input=add(top,'input','')
    input.type='search';input.placeholder='Nom, code ou extrait du récit…';input.value=query
    input.setAttribute('aria-label','Recherche dans la campagne')
    const select=add(top,'select','')
    select.setAttribute('aria-label','Rubrique')
    add(select,'option','Toutes les rubriques').value=''
    const close=add(top,'button','Fermer')
    close.onclick=()=>dialog.close()
    dialog.onclose=()=>dialog.remove()
    const status=add(dialog,'p','Chargement des textes…')
    status.setAttribute('role','status')
    const list=add(dialog,'section','')
    dialog.showModal();input.focus();input.select()
    if(!data){
      try{
        pending??=fetch(new URL('campagne.json',root)).then(r=>r.json()).then(rows=>rows.map(x=>{
          const name=fold(x.title),code=fold(x.code)
          return {...x,name,codeKey:code,group:x.slug.includes('/')?x.slug.split('/')[0]:'guides',
            key:[name,code,fold(x.cb),fold(x.body)].join(' ')}
        }))
        data=await pending
      }catch{pending=null;status.textContent='Chargement impossible. Fermez et réessayez ou ouvrez les fiches dans le menu.';return}
    }
    if(!dialog.open)return
    for(const k of [...new Set(data.map(x=>x.group))].sort())add(select,'option',categories[k]||k.charAt(0).toUpperCase()+k.slice(1)).value=k
    select.value=filter
    function search(limit=25){
      query=input.value;filter=select.value
      const q=fold(query),terms=q.split(' ').filter(Boolean)
      const matches=[]
      for(const row of data){
        if(filter&&filter!==row.group)continue
        if(!terms.every(t=>row.key.includes(t)))continue
        const score=!q?0:row.codeKey===q||row.name===q?100:row.name.startsWith(q)?85:row.name.includes(q)?70:row.codeKey.includes(q)||fold(row.cb)===q?60:row.key.includes(q)?40:0
        matches.push({row,score})
      }
      matches.sort((a,b)=>b.score-a.score||a.row.title.localeCompare(b.row.title,'fr'))
      status.textContent=matches.length?matches.length+' résultat'+(matches.length>1?'s':'')+' · Entrée pour ouvrir le premier':'Aucun résultat. Essayez un nom plus court ou changez de rubrique.'
      list.replaceChildren()
      for(const {row} of matches.slice(0,limit)){
        const a=add(list,'a','')
        a.href=href(row.slug,row.episode);a.dataset.routerIgnore=''
        add(a,'small',[categories[row.group]||row.group,row.code,row.cb].filter(Boolean).join('  ·  '))
        add(a,'strong',row.title)
        const sentences=row.body.split(/(?<=[.!?])\s+/)
        const passage=sentences.find(s=>q&&fold(s).includes(q))||sentences.find(s=>terms.some(t=>fold(s).includes(t)))||row.body
        const start=Math.max(0,fold(passage).indexOf(q)-48)
        if(passage)add(a,'span',(start?'…':'')+passage.slice(start,start+175)+(passage.length>start+175?'…':''))
      }
      if(matches.length>limit)add(list,'button','Afficher davantage').onclick=()=>search(limit+25)
    }
    input.oninput=select.onchange=()=>search()
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.querySelector('a')?.click()}
    search()
  }
  document.addEventListener('click',e=>{
    const menu=e.target.closest('.or-menu')
    if(menu){
      menu.setAttribute('aria-expanded',String(menu.parentElement.classList.toggle('or-expanded')))
      return
    }
    if(e.target.closest('[data-or-search],.search-button')){
      e.preventDefault();e.stopImmediatePropagation();openDesk()
    }
  },true)
  document.addEventListener('keydown',e=>{
    if(e.target.closest('input,textarea,select,[contenteditable],dialog')||e.altKey)return
    if(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
      e.preventDefault();e.stopImmediatePropagation();openDesk()
    }
  },true)
  document.addEventListener('nav',init)
  window.addEventListener('pageshow',init)
  init()
})()
