;(()=>{
  if(window.lecteurOrin) return
  window.lecteurOrin=true
  const list=/*PARCOURS*/[]
  const root=new URL('.',document.currentScript.src)
  const key='alrick.lecture.v1'
  const home=new URL('odyssee/',root).href
  const address=(e,n=0)=>new URL(e.slug+'.html?lecture='+n,root).href
  function add(parent,tag,text,cls,href){
    const el=document.createElement(tag)
    if(cls) el.className=cls
    if(href){el.href=href;el.dataset.routerIgnore=''}
    if(text)el.textContent=text
    parent.append(el)
    return el
  }
  function save(v){
    try {if(v)localStorage.setItem(key,JSON.stringify(v));else localStorage.removeItem(key);return true}
    catch{return false}
  }
  function bookmark(){
    try{const v=JSON.parse(localStorage.getItem(key))
      if(v&&Number.isInteger(v.n)&&v.n>=0&&list.some(e=>e.slug===v.slug))return v
    }catch{}
  }
  function shelf(box){
    const v=bookmark(), last=list.find(e=>e.slug===v?.slug)
    add(box,'small','CARNET DE VOYAGE   /   '+list.length+' ÉPISODES')
    add(box,'h2','Lire l’Odyssée')
    add(box,'a','Lire mes campagnes intégrales · Word ou texte','lr-main',new URL('integrale.html',root).href)
    add(box,'p','Ouvrez les fichiers de votre appareil pour retrouver tous les échanges. Les épisodes ci-dessous sont une sélection adaptée.')
    const row=add(box,'div','','lr-row')
    if(last)add(row,'a','Reprendre · '+last.title,'lr-main',address(last,v.n))
    add(row,'a','Commencer au premier épisode',last?'':'lr-main',address(list[0]))
    add(row,'a','Dernier épisode →','',address(list.at(-1)))
    if(last)add(row,'button','Effacer le marque-page').onclick=()=>{save(null);box.replaceChildren();shelf(box);box.querySelector('a').focus()}
    add(box,'p','Les épisodes disponibles suivent l’ordre des sources, avec des ellipses entre les séances. Le marque-page reste sur cet appareil si le stockage est autorisé.')
    const paths=add(box,'div','','lr-row')
    for(const [folder,label] of [['personnages','Personnages'],['lieux','Atlas'],['projets','Projets d’Orin']])
      add(paths,'a',label,'',new URL(folder+'/',root).href)
    const search=add(box,'input','','or-filter')
    search.type='search'
    search.placeholder='Retrouver un titre ou une séance (CB37…)'
    search.setAttribute('aria-label',search.placeholder)
    const count=add(box,'small','')
    count.setAttribute('aria-live','polite')
    const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
    search.oninput=()=>{
      const q=norm(search.value.trim())
      let n=0
      for(const d of box.querySelectorAll('details')){
        if(!d.dataset.saved)d.dataset.saved=String(d.open)
        let hits=0
        for(const a of d.querySelectorAll('.lr-entry')){
          const show=norm(a.textContent).includes(q)
          a.style.display=show?'':'none'
          if(show)hits++
        }
        d.hidden=!hits
        d.open=q?!!hits:d.dataset.saved==='true'
        if(!q)delete d.dataset.saved
        n+=hits
      }
      count.textContent=q?n+' / '+list.length+' épisodes':''
    }
    for(const [title,start,end] of [['Les routes d’Alrick · CB1',1,1],['Au-delà du pont · CB2',2,2],['Volume III · Ce qui se transmet',31,39],['Volume IV · Le temps des autres · CB41 à CB46',41,46]]){
      const group=list.filter(e=>+e.cb.slice(2)>=start&&+e.cb.slice(2)<=end)
      if(!group.length)continue
      const d=add(box,'details')
      d.open=group.includes(last||list[0])
      add(d,'summary',title+'  ·  '+group.length)
      for(const e of group){
        const a=add(d,'a','','lr-entry',address(e))
        add(a,'span',String(list.indexOf(e)+1).padStart(2,'0')+'   '+e.cb)
        add(a,'strong',e.title)
        add(a,'span',e.minutes+' min')
      }
    }
  }
  let active,cleanup=()=>{}
  function render(){
    const article=document.querySelector('article .markdown-preview-view')
    if(!article||active===article)return
    active=article;cleanup()
    const slug=document.body.dataset.slug
    const box=document.createElement('nav')
    box.className='lr'
    box.setAttribute('aria-label','Lecture de l’Odyssée')
    if(slug==='odyssee/index'){article.prepend(box);shelf(box);return}
    const params=new URLSearchParams(location.search)
    const back=list.find(e=>e.slug===params.get('retour'))
    const number=x=>/^\d{1,6}$/.test(x)?Number(x):0
    if(back){
      add(box,'a','← Revenir au passage · '+back.title,'lr-main',address(back,number(params.get('ligne'))))
      article.before(box)
      return
    }
    const i=list.findIndex(e=>e.slug===slug)
    if(i<0)return
    const e=list[i]
    if(!params.has('lecture')){
      add(box,'a','Lire dans l’ordre · '+(i+1)+' / '+list.length,'',address(e))
      add(box,'a','Sommaire','',home)
      article.prepend(box);return
    }
    const units=[...article.children].filter(node=>node.matches('p,h2,h3,ul,ol,blockquote,table,div'))
    if(!units.length)return
    const target=Math.min(number(params.get('lecture')),units.length-1)
    article.classList.add('lr-text')
    article.prepend(box)
    add(box,'small',e.cb+'   /   ÉPISODE '+(i+1)+' SUR '+list.length+'   /   '+e.minutes+' MIN')
    const nav=parent=>{
      const row=add(parent,'div','','lr-row')
      if(i)add(row,'a','← Précédent','',address(list[i-1]))
      add(row,'a','Sommaire','',home)
      if(list[i+1])add(row,'a','Suivant →','lr-main',address(list[i+1]))
      else add(row,'a','Reprise de la partie →','lr-main',new URL('jdr-alrick/cb47-reprise.html',root).href)
    }
    nav(box)
    const meter=add(box,'progress')
    meter.max=units.length;meter.value=target+1
    meter.setAttribute('aria-label','Avancement dans cet épisode')
    const tools=document.createElement('div')
    box.after(tools)
    tools.className='lr lr-tools'
    const menu=add(tools,'div','','lr-row')
    const outline=add(menu,'select')
    outline.setAttribute('aria-label','Aller à une section')
    add(outline,'option','Début de l’épisode').value=0
    units.forEach((el,n)=>{
      if(el.matches('h2,h3'))add(outline,'option',el.innerText||el.textContent).value=n
      for(const a of el.querySelectorAll('a[href]')){
        const u=new URL(a.href)
        if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname)||u.pathname===location.pathname||!u.pathname.slice(root.pathname.length).match(/^(personnages|lieux|projets|groupes|objets|maison|institutions|magie|creatures)\//))continue
        u.searchParams.set('retour',slug);u.searchParams.set('ligne',n)
        a.href=u.href;a.dataset.routerIgnore=''
      }
    })
    let current=target
    const copy=add(menu,'button','Copier le lien')
    copy.title='Copier le lien vers ce passage'
    copy.onclick=async()=>{const url=address(e,current);try{await navigator.clipboard.writeText(url);copy.textContent='Lien copié'}catch{window.prompt('Lien vers le passage',url)}}
    tools.append(meter)
    const status=add(box,'small')
    const bottom=add(article,'nav','','lr')
    nav(bottom)
    function mark(n){
      current=n;meter.value=n+1
      status.textContent=save({slug,n})?'Marque-page automatique · '+(n+1)+' / '+units.length:'Stockage indisponible · copiez le lien'
      outline.value=[...outline.options].filter(o=>+o.value<=n).at(-1).value
    }
    let landed
    const jump=n=>{
      clearTimeout(timer)
      mark(n)
      units[n].style.scrollMarginTop=(tools.offsetHeight+34)+'px'
      units[n].scrollIntoView({block:'start',behavior:'instant'})
      landed=units[n].getBoundingClientRect().top
    }
    outline.onchange=()=>{ready=true;jump(+outline.value)}
    let timer,ready=false
    const scroll=()=>{
      if(!ready)return
      clearTimeout(timer)
      timer=setTimeout(()=>{
        if(landed!==undefined&&Math.abs(units[current].getBoundingClientRect().top-landed)<2)return
        landed=undefined
        let n=units.findLastIndex(el=>el.getBoundingClientRect().top<=Math.max(tools.offsetHeight+64,tools.getBoundingClientRect().bottom+25))
        if(n<0)n=0
        if(tools.getBoundingClientRect().top>110)n=0
        if(current!==n){mark(n);copy.textContent='Copier le lien'}
      },120)
    }
    function begin(){
      if(ready)return
      ready=true;mark(target)
      if(target)requestAnimationFrame(()=>{if(article.isConnected)jump(target)})
    }
    window.addEventListener('scroll',scroll,true)
    cleanup=()=>{clearTimeout(timer);window.removeEventListener('scroll',scroll,true)}
    begin()
  }
  document.addEventListener('nav',render)
  window.addEventListener('pageshow',ev=>{if(ev.persisted&&document.body.dataset.slug==='odyssee/index'){active=null;document.querySelector('article .lr')?.remove();render()}})
  render()
})()
