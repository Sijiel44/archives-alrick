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
    const paths={"personnages":[["personnages/rev-01","Bram Vieux-Fer","Il imagine un refuge qui sert aussi les jours ordinaires. Avec Orin, il passe de la maquette du Mérien à une question très concrète pour Mara. Après trois jours de marche, où aura-t-on mal ?","maquette essayage","images/personnages/bram-concept.webp","Revenants · REV-01"],["personnages/rev-02","Ragna Pierre-Sèche","Quand Dagrin confie la gorge à Orin, elle lit les traces de ruissellement pendant que Torven prélève ses échantillons. Chez Mara, elle doit se défaire de son armure pour la prise de mesures.","neuf gorge essayage","images/personnages/ragna-concept.webp","Revenants · REV-02"],["personnages/rev-03","Kelm Poing-Calme","Demi-orc, il raconte le jour où il a défendu son frère et ce que sa force lui a coûté. Sur la route des Montagnes, Orin lui promet un marteau.","porte beurre","images/personnages/kelm-poing-calme-portrait-concept-v01.webp","Revenants · REV-03"],["personnages/rev-04","Vaëra","Éclaireuse, elle reconnaît une arme sous le dessin d’un couteau de table. Avec Orin et Tairin, elle sait aussi transformer une sacoche de courrier en une histoire à dormir debout.","marteau beurre forgeciel canard deux-maries CB46","images/personnages/vaera-portrait-proposition.webp","Revenants · REV-04"],["personnages/rev-05","Torven Cendreval","Le médecin répartit son matériel entre plusieurs montures. Chez Mara, tout son équipement compte. Plus tard, il accepte la bénédiction d’Orin et rejoint sa suite divine.","neuf arches gorge essayage CB46","images/personnages/torven-portrait-medecin-proposition.webp","Revenants · REV-05"],["personnages/rev-06","Heimdall","Veilleur de la compagnie, il partage avec Aldren une histoire qui commence par une liberté accordée par Orin. À son retour, il raconte au prince comment on perd en prenant le chemin le plus court.","aldren essayage toiture","images/personnages/heimdall-portrait.webp","Revenants · REV-06"],["personnages/rev-07","Haldrek","Le capitaine prépare le retour des siens. Il rejoint la cérémonie de Torgarl à Aldhammar. La remise individuelle de son coffret reste à documenter.","neuf CB42","images/personnages/haldrek-portrait-capitaine-proposition.webp","Revenants · REV-07"],["personnages/rev-08","Eamon","Il consigne le projet des métiers de la mer. En CB46, l’archimage du huitième cercle choisit de rejoindre Orin avec Torven. Il reste vivant et mortel, Revenant et non Rappelé.","chevres parente barre CB46","images/personnages/eamon-concept.webp","Revenants · REV-08"],["personnages/rev-09","Névane Carte-Claire","Revenante d’honneur, elle poursuit ses activités à Skalor. Le nécessaire cartographique préparé pour elle ne crée aucune obligation de mission.","essayage compagnie","","Revenants · REV-09"],["personnages/per-cb2-orin","Orin · Alrick","Du vieux pont à la Maison divine, le prince nain apprend à laisser d’autres choisir. Aionel lui demande jusqu’où cette liberté s’étend pour lui-même.","pont aldren accueil-divin aionel CB46","","Entourage · PER-CB2-ORIN"],["personnages/per-cb31-ylva","Ylva","Elle reprend le projet de fête sur une feuille neuve. Pendant l’absence d’Orin, elle rappelle à la famille pourquoi les portes devaient s’ouvrir.","portes toiture deux-maries","images/personnages/ylva-portrait-concept-v01.webp","Entourage · PER-CB31-YLVA"],["personnages/per-cb31-astrid","Astrid","Orin lui confie la direction du fonds destiné aux études et aux ateliers. Elle avait deviné qui trouverait les erreurs sur les maquettes royales.","etreinte portes toiture","","Entourage · PER-CB31-ASTRID"],["personnages/per-cb2-torgarl","Torgarl le Brave","Arrière-grand-père d’Orin, il l’accompagne au vieux pont. Le roi doit ensuite prévoir ce que l’arrivée de quelques amis du prince implique pour les maîtres de Forgeciel.","etreinte pont chaises forgeciel toiture deux-maries","","Entourage · PER-CB2-TORGARL"],["personnages/per-cb43-elyan-corbeau-gris","Elyan Corbeau-Gris","Son autonomie oblige Orin à chercher les mots de leur parenté. Le vocabulaire familial employé avec Veylan a ici un sens figuré.","parente CB45","","Entourage · PER-CB43-ELYAN-CORBEAU-GRIS"]],"lieux":[["","Brumefer","Le départ du voyage. Revenir au vieux frêne, puis suivre la route du fleuve.","brumefer frene marais","images/odyssee/brumefer-frene.webp","Atlas"],["","Le Mérien","Dans les bois, Aldren prend forme. Aux jardins, Lévara et Bram pensent à ceux qui viendront après eux.","aldren maquette","images/odyssee/aldren.webp","Atlas"],["","Les Montagnes de l’Aube","Du chantier de la gorge aux cours du palais, les métiers entrent dans la vie du royaume.","gorge portes essayage forgeciel toiture","images/odyssee/patrons.webp","Atlas"],["","Skeldvik","Du côté des chantiers et des fumoirs, la fête déborde des tavernes. Retrouver les métiers qui inspirent la Barre.","barre skeldvik","images/odyssee/skeldvik.webp","Atlas"],["","Valbrume","Revenir à la ville du premier volume avant de rejoindre Édric et Maëlya le jour de leur mariage.","valbrume deux-maries","","Atlas"],["","Aurignac","Nom de séance conservé pour la route de CB46. Le lien avec Orignac ou Bréval reste ouvert.","CB46","","Atlas"]],"projets":[["projets/proj-cb32-profondeur-nord","Défense du Nord","Observer et ralentir l’adversaire en profondeur. Si la première ligne cède, qui maintient le passage des renforts ?","","","Doctrine proposée"],["projets/proj-cb34-traite-ingenierie-magique","Le traité d’ingénierie","Décrire les dispositifs spatiaux pour qu’un autre artisan puisse reproduire le geste. Reste à éprouver le texte entre des mains novices.","crayon","","Rédaction"],["projets/proj-cb38-transport-guide","Les sept cités","Relier fret et voyageurs. Le choix des dessertes locales déterminera qui bénéficie réellement du trajet entre les villes.","cassian","","Réseau envisagé"],["projets/proj-cb38-industrie-outils","Les outils réparables","Les sécurités arrêtent la machine. Pour qu’Orinor puisse réparer la pompe sur place, ses ateliers auront besoin du bon plan.","crayon etagere pompe","","Démonstration en CB39"],["projets/proj-cb46-centre","Le Centre interuniversitaire","Sariel note les attentes. Émile demande à présenter ses inventions. Son admission reste ouverte.","CB46","","Candidatures en discussion"]]}
    const scenes={"brumefer":["chroniques/lecture-brumefer","CB1 · Brumefer"],"frene":["chroniques/lecture-frene","CB1 · Le vieux frêne"],"marais":["chroniques/lecture-marais","CB1 · Sur le fleuve"],"sigrid":["chroniques/lecture-sigrid","CB1 · Le Champ des Noms"],"chale":["chroniques/lecture-chale","CB1 · L’atelier d’Elyra"],"forge":["chroniques/lecture-forge","CB1 · Chez le forgeron"],"carnets":["chroniques/lecture-carnets","CB1 · À la bibliothèque"],"echos":["chroniques/lecture-echos","CB1 · La cérémonie"],"deux-plumes":["chroniques/lecture-deux-plumes","CB1 · La route de l’ouest"],"soren":["chroniques/lecture-soren","CB1 · La cité engloutie"],"lys":["chroniques/lecture-lys","CB1 · Auprès du luthier"],"valbrume":["chroniques/lecture-valbrume","CB1 · Valbrume"],"chantier":["chroniques/lecture-chantier","CB1 · Le chantier"],"pousses":["chroniques/lecture-pousses","CB1 · Les jeunes arbres"],"roue":["chroniques/lecture-roue","CB1 · Le retour"],"etreinte":["chroniques/lecture-etreinte","CB2 · Les retrouvailles"],"couronne-pierres":["chroniques/lecture-couronne-pierres","CB2 · La fête du retour"],"moulin":["chroniques/lecture-moulin","CB2 · Les plans des deux rives"],"murets":["chroniques/lecture-murets","CB2 · Chez les Nahrim"],"comptes":["chroniques/lecture-comptes","CB2 · Autour de la carte"],"pont":["chroniques/lecture-pont","CB2 · Le vieux pont"],"volontes":["chroniques/lecture-volontes","CB2 · À l’écoute"],"siege":["chroniques/lecture-siege","CB2 · Les plans des enfants"],"belle-rive":["chroniques/lecture-belle-rive","CB2 · À Belle-Rive"],"brassin":["chroniques/lecture-brassin","CB2 · Chez Elda"],"neuf":["chroniques/lecture-neuf","CB2 · La Compagnie du Mérien"],"porte":["chroniques/lecture-porte","CB2 · Sur la route"],"arches":["chroniques/lecture-arches","CB2 · Les témoignages de Lethrann"],"rive-grise":["chroniques/lecture-rive-grise","CB2 · Au Seuil"],"terrasses":["chroniques/lecture-terrasses","CB2 · Sur les terrasses du Sud"],"marges":["chroniques/lecture-marges","CB2 · Dans la bibliothèque"],"retour-possible":["chroniques/lecture-retour-possible","CB2 · Les cartes et les foyers"],"aldren":["chroniques/lecture-aldren","CB2 · Dans les bois du Mérien"],"maquette":["chroniques/lecture-maquette","CB2 · Les projets du Mérien"],"appel":["chroniques/lecture-appel","CB2 · La dernière écoute"],"marteau":["chroniques/lecture-marteau","CB2 · Vers les Montagnes de l’Aube"],"beurre":["chroniques/lecture-beurre","CB31 · Le couteau à beurre"],"gorge":["chroniques/lecture-gorge","CB31 · La carte et la roche"],"portes":["chroniques/lecture-portes","CB31 · Pour une nuit, le palais"],"essayage":["chroniques/lecture-essayage","CB32 · Revenez dans trois jours"],"chevres":["chroniques/lecture-chevres","CB32 · Une carte incomplète"],"parente":["chroniques/lecture-parente","CB33 · Le mot le moins mauvais"],"chaises":["chroniques/lecture-chaises","CB33 · Encore une chaise"],"forgeciel":["chroniques/lecture-forgeciel","CB34 · Quelques amis à Forgeciel"],"irindra":["chroniques/lecture-irindra","CB34 · Est-ce que je peux le garder ?"],"crayon":["chroniques/lecture-crayon","CB34 · L’histoire d’une main"],"peche":["chroniques/lecture-peche","CB35 · À la pêche, méthodiquement"],"accueil-divin":["chroniques/lecture-accueil-divin","CB35 · La liberté de repartir"],"toiture":["chroniques/lecture-toiture","CB36 · Le charpentier de la Couronne"],"etagere":["chroniques/lecture-etagere","CB36 · La liste de Marek"],"barre":["chroniques/lecture-barre","CB37 · Le poids du trophée"],"skeldvik":["chroniques/lecture-skeldvik","CB37 · La rue entre les tavernes"],"canard":["chroniques/lecture-canard","CB38 · La boîte du voyageur"],"cassian":["chroniques/lecture-cassian","CB38 · Ce que voit Cassian"],"deux-maries":["chroniques/lecture-deux-maries","CB39 · Avant que la salle ne les réclame"],"pompe":["chroniques/lecture-pompe","CB39 · La pièce de rechange"],"aionel":["chroniques/lecture-aionel","CB39 · Même pour vous ?"],"CB42":["chroniques/c42-10","CB42 · Aldhammar"],"compagnie":["chroniques/c42-09","CB42 · La compagnie"],"CB45":["jdr-alrick/cb45-journal-canon","CB45 · Chez Elyan"],"CB46":["jdr-alrick/cb46-journal","CB46 · Journal"]}
    const [section,page]=slug?.split('/')||[]
    const article=document.querySelector('article .markdown-preview-view')
    const rows=Object.hasOwn(paths,section)?paths[section]:[]
    const self=rows.find(x=>x[0]===slug)
    if(article&&rows.length&&!article.querySelector('.or-atlas')&&(page==='index'||self)){
      const panel=document.createElement('section')
      panel.className='or-atlas'
      if(self)article.append(panel)
      else article.prepend(panel)
      const names={personnages:'Les Revenants et les proches d’Orin',lieux:'Sur les routes d’Orin',projets:'Où en sont les chantiers ?'}
      add(panel,'h2',self?'Retrouver les scènes':names[section])
      const input=add(panel,'input','')
      input.className='or-filter'
      input.type='search'
      input.placeholder='Filtrer par nom, mot ou séance…'
      input.setAttribute('aria-label',input.placeholder)
      input.hidden=!!self
      const grid=add(panel,'div','')
      grid.className='or-grid'
      for(const [id,name,bio,keys,img,tag] of self?[self]:rows){
        const card=add(grid,'section','')
        const route=keys.split(' ').filter(Boolean).map(k=>scenes[k])
        if(img&&!self){
          const link=add(card,'a','')
          link.href=id?href(id):href(route[0][0],true)
          link.dataset.routerIgnore=''
          const pic=add(link,'img','')
          pic.alt=section==='personnages'?'Portrait de '+name:'Scène du voyage · '+name
          pic.loading='lazy'
          pic.src=new URL(img,root).href
          pic.onerror=()=>link.remove()
        }
        const inner=add(card,'div','')
        if(!self){
          add(inner,'small',tag)
          const h=add(inner,'h3','')
          if(id)add(h,'a',name).href=href(id)
          else h.textContent=name
          add(inner,'p',bio)
        }
        for(const [target,label] of route){
          const l=add(inner,'a',label)
          l.href=href(target,true)
          l.dataset.routerIgnore=''
        }
        if(self)add(inner,'a','← '+names[section]).href=new URL(section+'/',root).href
      }
      const empty=add(panel,'p','Aucun résultat dans cette sélection.')
      empty.hidden=true
      input.oninput=()=>{
        const query=fold(input.value)
        let n=0
        for(const el of grid.children){
          el.hidden=!fold(el.textContent).includes(query)
          if(!el.hidden)n++
        }
        empty.hidden=!!n
      }
      if(!self)add(panel,'h2','Index complet')
    }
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
