import { SCENARIOS, exportScenario } from './scenarios.mjs';
import { ADVENTURE_SCENE_KEY, CREATIONS_KEY, importedAdventure } from './store.mjs';

const el = (tag, text, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; };
const button = (title, callback, style = 'secondary') => { const b = el('button', title, style); b.type = 'button'; b.addEventListener('click', callback); return b; };
const labelled = (label, control) => { const field = el('label', label); field.append(control); return field; };
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const fmt = value => value === 'one-shot' ? 'One-shot' : 'Mini-campagne';
const counts = bundle => `${bundle.scenes.length} scènes · ${bundle.creations.length-1} fiches · ${bundle.steps?.length ?? 0} indices et objectifs`;

export function createScenarioUI({ getCampaign, canWrite, canCreate, load, newCampaign, importFile, createAdventure, openExisting, openCampaigns, openBackups, download, readFresh }) {
  const host = document.getElementById('view-scenarios');
  const heading = el('header', undefined, 'view-heading scenario-heading');
  const title = el('h1','Bibliothèque de scénarios'); title.id = 'scenarios-title'; title.tabIndex = -1;
  const intro = el('div'); intro.append(title,el('p','Choisissez une aventure prête à jouer, relisez sa préparation MJ et chargez ses scènes dans la Fresque.','muted'));
  const context = el('p','','scenario-context'); context.setAttribute('role','status');
  heading.append(intro,context); host.append(heading);
  const toolbar = el('div',undefined,'actions scenario-toolbar');
  const imported = button('Importer un fichier d’aventure',importFile);
  const make = button('Créer une aventure',createAdventure);
  toolbar.append(imported,make,button('Mes campagnes',openCampaigns)); host.append(toolbar);
  const search = el('input'); search.id='scenarios-search'; search.type='search'; search.placeholder='Titre, territoire ou thème';
  const format = el('select'); format.id='scenarios-format'; format.append(new Option('Tous les formats',''),new Option('One-shots','one-shot'),new Option('Mini-campagnes','campaign'));
  const level = el('select'); level.id='scenarios-level'; level.append(new Option('Tous les niveaux',''),...Array.from({length:25},(_,i)=>new Option(`Niveau ${i+1}`,String(i+1))));
  const filters=el('div',undefined,'panel scenario-filters'); filters.append(labelled('Rechercher',search),labelled('Format',format),labelled('Niveau du groupe',level)); host.append(filters);
  const results=el('section',undefined,'scenario-section'); results.setAttribute('aria-labelledby','scenario-official-heading');
  const officialHeading=el('div',undefined,'panel-heading'); const officialTitle=el('h2','Scénarios des Chroniques');officialTitle.id='scenario-official-heading';
  const count=el('p','','muted'); count.setAttribute('role','status'); officialHeading.append(officialTitle,count);
  const grid=el('div',undefined,'scenario-grid');results.append(officialHeading,grid);host.append(results);
  const personal=el('section',undefined,'panel scenario-personal'); const personalHead=el('div',undefined,'panel-heading');
  const personalTitle=el('h2','Mes aventures');personalTitle.id='scenario-personal-heading';personal.setAttribute('aria-labelledby',personalTitle.id);
  personalHead.append(personalTitle,button('Sauvegardes et partage de campagne',openBackups)); personal.append(personalHead,el('p','Partagez un scénario seule­ment, sans le journal ni les personnages joueurs. Une sauvegarde complète inclut les données privées de la campagne : transmettez-la uniquement au MJ choisi.','muted'));
  const personalList=el('div',undefined,'scenario-personal-list');personal.append(personalList);host.append(personal);
  const dialog=el('dialog',undefined,'scenario-export-dialog');dialog.id='scenario-export-dialog'; dialog.setAttribute('aria-labelledby','scenario-export-title');
  const exportTitle=el('h2','Partager une aventure');exportTitle.id='scenario-export-title';
  const exportName=el('p','','muted');const notes=el('input');notes.type='checkbox';notes.id='scenario-export-notes';
  const noteLabel=labelled('Inclure les notes privées du scénario (MJ uniquement)',notes);noteLabel.className='scenario-check';
  const warning=el('p','Le fichier contient la préparation narrative sélectionnée et peut révéler les dénouements. Il n’inclut pas les journaux de séance, PJ, historique des décisions, profils de combat ou notes de table. Relisez aussi les textes avant de l’envoyer.','notice');
  const status=el('p','','muted');status.setAttribute('role','status');
  const review=el('details');review.append(el('summary','Relire le fichier exact avant téléchargement')); const preview=el('pre','','scenario-export-preview');review.append(preview);
  const downloadBtn=button('Télécharger le fichier d’aventure',async()=>{
    if (!selected || !prepared || !canWrite()) return;
    downloadBtn.disabled=true;
    try{
      const saved=await readFresh();
      if (!saved || !dialog.open || saved.id!==selected.campaignId || saved.revision!==selected.revision) throw new Error('La campagne a changé. Fermez puis rouvrez cette fenêtre pour relire la version actuelle.');
      const next=exportScenario(saved,selected.adventureId,{includeNotes:notes.checked});
      const content=JSON.stringify(next.bundle,null,2);
      if(content!==prepared.text) throw new Error('Le fichier a changé. Relisez la version actuelle avant le partage.');
      download(content,'application/json',`${next.bundle.source.id}.aventure.json`);
      status.textContent='Fichier préparé. Transmettez-le au MJ de votre choix, qui pourra l’importer depuis Scénarios.';
    }catch(e){status.textContent=e.message;}finally{downloadBtn.disabled=!prepared;}
  },'');
  dialog.append(exportTitle,exportName,warning,noteLabel,status,review,el('div',undefined,'actions'));
  dialog.lastElementChild.append(downloadBtn,button('Fermer',()=>dialog.close()));
  document.body.append(dialog);let selected,prepared;
  notes.addEventListener('change',refreshExport);
  dialog.addEventListener('close',()=>{selected=undefined;prepared=undefined;preview.textContent='';});
  function refreshExport(){
    prepared=undefined;downloadBtn.disabled=true;preview.textContent='';
    if(!selected)return;
    const campaign=getCampaign();
    if(campaign?.id!==selected.campaignId||campaign.revision!==selected.revision){status.textContent='Campagne modifiée : rouvrez cette fenêtre.';return;}
    try{
      const {bundle,omitted}=exportScenario(campaign,selected.adventureId,{includeNotes:notes.checked});
      const text=JSON.stringify(bundle,null,2);prepared={bundle,text};
      status.textContent=`${counts(bundle)}. ${omitted ? `${omitted} ressource(s) hors de l’aventure ne sont pas copiées ; les codes publics restent notés lorsqu’ils sont disponibles. ` : ''}${notes.checked?'Notes MJ du scénario incluses.':'Notes privées exclues.'}`;
      preview.textContent=text;downloadBtn.disabled=!canWrite();
    }catch(e){ status.textContent=e.message; }
  }
  function openExport(entry){
    const c=getCampaign();if(!c||!canWrite())return;
    selected={adventureId:entry.id,campaignId:c.id,revision:c.revision};
    exportName.textContent=`${entry.name} · ${c.name}`;notes.checked=false;review.open=false;refreshExport();
    dialog.showModal();notes.focus();
  }
  function renderCatalogue(){
    const term=normalize(search.value);
    const chosen=SCENARIOS.filter(s=>(!format.value||s.format===format.value)&&(!level.value||(s.levelMin<=Number(level.value)&&Number(level.value)<=s.levelMax))&&(!term||normalize([s.title,s.region,s.summary,...s.tags].join(' ')).includes(term)));
    count.textContent=`${chosen.length} scénario${chosen.length!==1?'s':''}`;
    const c=getCampaign();
    grid.replaceChildren(...chosen.map(s=>{
      const article=el('article',undefined,'panel scenario-card');
      const img=el('img');img.src=s.image;img.alt=s.alt;img.loading='lazy';img.decoding='async';
      const body=el('div',undefined,'scenario-card-body'); const label=el('p',`${fmt(s.format)} · ${s.duration}`,'scenario-kicker');
      const head=el('h3',s.title);const meta=el('p',`${s.region} · Niveaux ${s.levelMin}–${s.levelMax}`,'muted');
      const tags=el('ul',undefined,'scenario-tags'); tags.append(...s.tags.map(tag=>el('li',tag)));
      const info=el('p',counts(s.bundle),'scenario-counts');
      const cardActions=el('div',undefined,'actions scenario-card-actions');
      const already=c&&importedAdventure(c,s.bundle.source.id);
      if(already) cardActions.append(button('Retrouver dans la Fresque',()=>openExisting(already),''));
      else if(c) {const start=button('Relire et charger',()=>load(s.bundle),'');start.disabled=!canWrite();cardActions.append(start);}
      else {const start=button('Créer une campagne',()=>newCampaign(s.bundle,s),'');start.disabled=!canCreate();cardActions.append(start);}
      if(c) {const fresh=button('Nouvelle campagne',()=>newCampaign(s.bundle,s));fresh.disabled=!canCreate();cardActions.append(fresh);}
      cardActions.append(button('Télécharger le scénario',()=>download(JSON.stringify(s.bundle,null,2),'application/json',`${s.id}.aventure.json`)));
      body.append(label,head,meta,el('p',s.summary),tags,info,cardActions);article.append(img,body);return article;
    }));
    if(!chosen.length)grid.append(el('p','Aucun scénario ne correspond à ces filtres.','empty'));
  }
  function render(){
    const c=getCampaign(); context.textContent=c?`Destination · ${c.name}`:'Aucune campagne ouverte';
    imported.disabled=!canWrite();make.disabled=!canWrite();
    renderCatalogue();
    const entries=(c?.[CREATIONS_KEY]??[]).filter(item=>item.kind==='adventure');
    const cards=entries.map(entry=>{
      const row=el('article',undefined,'scenario-owned');const info=el('div');
      const sceneCount=c.scenes.filter(scene=>scene[ADVENTURE_SCENE_KEY]?.adventureId===entry.id).length;
      info.append(el('h3',entry.name),el('p',sceneCount?`${sceneCount} scène(s) dans la Fresque`:'Préparez les scènes avant de partager.','muted'));
      const actions=el('div',undefined,'actions');
      const open=button(sceneCount?'Ouvrir les scènes':'Préparer l’aventure',()=>openExisting(entry));open.disabled=!canWrite();
      const share=button('Partager ce scénario',()=>openExport(entry),'');share.disabled=!sceneCount||!canWrite();
      actions.append(open,share);row.append(info,actions);return row;
    });
    personalList.replaceChildren(...cards);
    if(!entries.length)personalList.append(el('p',c?'Aucune aventure préparée. Chargez un scénario ci-dessus ou créez-en un.':'Ouvrez une campagne pour voir ou partager ses aventures.','empty'));
  }
  search.addEventListener('input',renderCatalogue);format.addEventListener('change',renderCatalogue);level.addEventListener('change',renderCatalogue);
  return {render};
}
