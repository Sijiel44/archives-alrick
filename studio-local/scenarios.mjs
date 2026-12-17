import { CREATION_TYPES } from './creations.mjs';
import { ADVENTURE_SCENE_KEY, CREATIONS_KEY, FRESQUE_LINKS_KEY, readAdventurePackage } from './store.mjs';
import { questSteps } from './quetes.mjs';

const FORMAT = 'chroniques-entre-rives.aventure';
const copy = value => structuredClone(value);
const detailsFor = (kind, values = {}) => Object.fromEntries(CREATION_TYPES[kind].fields.map(({key}) => [key, values[key] ?? '']));
const card = (prefix, entry) => ({
  id: `creation-${prefix}-${entry.key}`, kind: entry.kind, name: entry.name, description: entry.description ?? '',
  notes: entry.notes ?? '', state: 'ready', details: detailsFor(entry.kind, entry.details),
  parentId: null, links: [],
});
export function makeScenario(spec) {
  const prefix = spec.id;
  const entries = spec.cards.map(entry => card(prefix, entry));
  const id = key => `creation-${prefix}-${key}`;
  const sceneId = key => `scene-${prefix}-${key}`;
  const stepId = key => `quest-step-${prefix}-${key}`;
  const main = card(prefix, { key: 'aventure', kind: 'adventure', name: spec.title, description: spec.summary,
    notes: spec.notes, details: {
      hook: spec.hook, audience: `Niveaux ${spec.levelMin}–${spec.levelMax} · ${spec.duration} · ${spec.region}`,
      scenes: spec.scenes.map(s => s.title).join('\n'), outcomes: spec.outcomes,
    } });
  main.links = entries.map(item => item.id);
  const scenes = spec.scenes.map(s => ({ id: sceneId(s.key), title: s.title, description: s.description,
    privateNotes: s.notes ?? '', referenceIds: (s.refs ?? []).map(id) }));
  const routes = spec.routes ?? spec.scenes.slice(1).map((s, i) => [spec.scenes[i].key, s.key, 'Suite possible']);
  const links = routes.map(([from, to, label], i) => ({ id: `branche-${prefix}-${i+1}`, fromId: sceneId(from), toId: sceneId(to), label }));
  const steps = (spec.steps ?? []).map(step => ({
    id: stepId(step.key), kind: step.kind, questId: step.parent ? id(step.parent) : main.id,
    title: step.title, playerText: step.playerText ?? '', notes: step.notes ?? '', sceneIds: (step.scenes ?? []).map(sceneId),
    references: (step.refs ?? []).map(key => ({ id: id(key), scope: 'campaign' })),
  }));
  return readAdventurePackage(JSON.stringify({ format: FORMAT, version: 2,
    source: { id: prefix, version: 1, reference: spec.reference ?? 'Les Chroniques d’Entre-Rives · Scénarios' },
    adventureId: main.id, creations: [main, ...entries], scenes, links, steps }));
}

const source = [
  {
    id: 'scn-refuge-deux-clefs', title: 'Le refuge aux deux clefs', format: 'one-shot', duration: '2–3 h', levelMin: 1, levelMax: 3,
    region: 'Keldrun · Dégel-Court', tags: ['Médiation', 'Montagne', 'Entraide'], image: '../media/saisons/pont-hiver.webp',
    alt: 'Pont et chemin de montagne en hiver', summary: 'Deux groupes ont réservé la même salle d’un refuge. À l’approche de la nuit, les aventuriers doivent trouver une solution équitable et sûre.',
    hook: 'Sovan des Trois Feux demande aux PJ de l’aider à vérifier deux réservations incompatibles avant l’arrivée de la nuit.',
    notes: 'One-shot d’initiation librement adapté de AUBE-012-Q-REFUGE. Aucun criminel imposé. Décrire le froid, le feu et le soulagement d’un toit ; donner aux deux groupes des besoins légitimes. Ne faire ouvrir aucun passage fermé ou bâtiment non autorisé. Accueillir une proposition des joueurs si la capacité, le consentement et les conditions le permettent. Si les ressources manquent, une demande de relais aux guides suffit.',
    outcomes: 'Accord équitable, autre accueil confirmé, relais aux services, ou constat d’un problème de capacité. Rémunération ou hébergement, contact de guide et initiation à la préparation d’un séjour ; progression selon les règles existantes.',
    cards: [
      { key:'sovan', kind:'npc', name:'Sovan des Trois Feux', description:'Gardien de refuge, calme et attentif. « D’abord, assieds-toi. Ensuite, on regarde ce qui est ouvert. »', details:{role:'Responsable du refuge',motivation:'Que personne ne soit abandonné et que les places soient attribuées honnêtement.',relations:'Guides de Dégel-Court ; AUBE-012-P-SOVAN',posture:'Allié / rédemption'} },
      { key:'voyageurs',kind:'encounter',name:'Deux réservations',description:'Un groupe transporte des fournitures ; l’autre a besoin de repos.',details:{participants:'Deux groupes de voyageurs et Sovan',trigger:'Deux reçus valides pour la même salle',outcomes:'Vérifier, redistribuer, réserver un autre lieu ou transmettre aux guides.'} },
      { key:'mandat',kind:'quest',name:'Accueillir les voyageurs',description:'Maintenir un accueil sûr sans accuser un groupe par principe.',details:{hook:'Deux réservations se contredisent.',objective:'Proposer un accueil réaliste et entendu des voyageurs.',outcomes:'Accord, solution de remplacement, ou transmission aux secours.',reward:'Honoraires, repas, nuit ou atelier de préparation.'} },
    ],
    scenes:[
      { key:'arrivee',title:'Le feu du refuge',description:'Le vent se lève ; Sovan vous accueille et dépose deux reçus sur la table.',notes:'Faire parler Sovan et les deux groupes. Les reçus ne prouvent pas une intention malveillante. Distribuer l’indice des horaires par les reçus, les témoignages ou le registre.',refs:['sovan','voyageurs','mandat'] },
      { key:'choix',title:'Deux besoins, un seul toit',description:'Les voyageurs exposent leurs besoins. Quelles possibilités d’accueil restent ouvertes ?',notes:'Proposer des options sans en imposer une : répartir les espaces disponibles, demander un relais, reporter une livraison. Faire vérifier la capacité par Sovan ; ne pas prétendre garantir un accès fermé.',refs:['sovan','voyageurs','mandat'] },
      { key:'accord',title:'Une nuit pour tous',description:'Les voyageurs attendent vos propositions ; le maître des lieux doit confirmer l’arrangement.',notes:'Si une place sûre manque, prendre contact avec les services de guides. Les PJ réussissent par un compte rendu honnête et une aide adaptée.',refs:['mandat','sovan'] },
      { key:'matin',title:'Le retour du jour',description:'Le refuge s’éveille. Chacun peut raconter ce que cette nuit a changé pour lui.',notes:'Convenir d’une récompense. Sovan peut offrir une initiation aux séjours de montagne. Laisser un lien pour une prochaine mission, sans avantage chiffré automatique.',refs:['sovan','mandat'] },
    ],
    steps:[
      { key:'recu',kind:'clue',parent:'mandat',title:'Deux reçus pour une seule salle',playerText:'Les deux réservations doivent être comparées avec le registre.',notes:'L’indice peut être découvert par les reçus, par Sovan ou par les témoignages.',scenes:['arrivee','choix'],refs:['voyageurs'] },
      { key:'besoins',kind:'objective',parent:'mandat',title:'Entendre les besoins des deux groupes',playerText:'Recueillir les besoins et les contraintes.',notes:'Aucun test unique ne bloque cette étape.',scenes:['arrivee','choix'],refs:['sovan'] },
      { key:'solution',kind:'objective',parent:'mandat',title:'Faire confirmer une solution sûre',playerText:'Présenter une solution aux voyageurs et au refuge.',scenes:['choix','accord'],refs:['mandat'] },
    ],
  },
  {
    id:'scn-belier-carriere',title:'Le bélier de la carrière',format:'one-shot',duration:'3–4 h',levelMin:1,levelMax:3,
    region:'Aldhammar · Perron-Vieux',tags:['Exploration','Faune','Enquête'],image:'../media/atlas/grande-echine.webp',alt:'Versants et reliefs de la Grande Échine',
    summary:'Une présence étrange inquiète des tailleurs de pierre. Les aventuriers observent les traces, protègent les passants et décident comment faire cesser le danger.',
    hook:'Hilde et Dervik ont reçu des signalements concernant les abords d’un ancien site de taille de pierre.',
    notes:'Adaptation de AUBE-012-Q-BELIER. Le MJ choisit la présence réelle : bélier ordinaire, bruit de travail ou Bélier de la dalle noire ESP-ER-030 si le milieu existant est approprié. Cette espèce n’a pas de profil 5d6 validé ; ne pas lui imposer de statistiques. Issue par observation, évitement, appel aux spécialistes ou repli. Aucun accès à l’excavation abandonnée.',
    outcomes:'Rapport permettant un accès sûr, retrait temporaire demandé aux autorités, ou nouvelle observation ; rémunération, carnet ou cours d’observation de terrain.',
    cards:[
      {key:'hilde',kind:'npc',name:'Hilde Vent-de-Laine',description:'Bergère naine, pragmatique, attachée au soin des animaux.',details:{posture:'Allié / rédemption',role:'Éleveuse',motivation:'Comprendre avant d’accuser.',relations:'AUBE-012-P-HILDE, Dervik'}},
      {key:'dervik',kind:'npc',name:'Dervik Main-de-Bois',description:'Réparateur des petits ouvrages.',details:{posture:'Allié / rédemption',role:'Artisan',motivation:'Protéger l’accès et les travailleurs.',relations:'AUBE-012-P-DERVIK, Hilde'}},
      {key:'animal',kind:'encounter',name:'La présence de la carrière',description:'Des traces et des témoignages ne concordent pas.',details:{participants:'Tailleurs de pierre, passants, éventuel animal',trigger:'Signalements depuis un passage public',outcomes:'Observation à distance, repli, alerte et expertise. ESP-ER-030 en option, sans profil inventé.'}},
      {key:'mandat',kind:'quest',name:'Rétablir la confiance du passage',description:'Distinguer observations et rumeurs.',details:{hook:'Les ouvriers craignent de reprendre un accès.',objective:'Rapporter des indices vérifiés et protéger les personnes.',outcomes:'Rapport, restriction temporaire ou médiation.',reward:'Honoraires ou leçon de lecture de traces.'}},
    ],
    scenes:[
      {key:'temoins',title:'Les tailleurs racontent',description:'Hilde et Dervik vous présentent des témoins dont les récits diffèrent.',notes:'Donner une trace sonore, une empreinte ou une heure contradictoire par au moins deux sources. Ne pas déduire la nature de la créature du seul récit.',refs:['hilde','dervik','animal','mandat']},
      {key:'abords',title:'L’écho des pierres',description:'Depuis un chemin ouvert, vous voyez les abords de la carrière et les passages utilisés par les ouvriers.',notes:'Utiliser des traces visibles et l’avis de Hilde. Respecter les limites autorisées. Les pentes, la poussière et les sons rendent les observations ambiguës.',refs:['hilde','animal']},
      {key:'rencontre',title:'Un instant de tension',description:'Les bruits s’amplifient. Les ouvriers hésitent à suivre la route habituelle.',notes:'Si animal présent : il défend son espace, et le retrait avec alerte est un succès. Si aucun animal : retrouver le témoignage ou le bruit de travail qui explique la situation. Une opposition n’est pas requise. Si un affrontement est choisi, utiliser un profil du moteur adapté déjà disponible et ne pas l’attribuer arbitrairement à ESP-ER-030.',refs:['animal','mandat']},
      {key:'rapport',title:'Ce que la pierre a dit',description:'Les habitants attendent votre compte rendu ; ils doivent pouvoir décider à partir de faits.',notes:'Rendre les incertitudes explicites. Définir récompense et suite éventuelle : aider les responsables à rétablir le passage ou approfondir une observation.',refs:['dervik','hilde','mandat']},
    ],
    steps:[
      {key:'pistes',kind:'clue',parent:'mandat',title:'Témoignages divergents',playerText:'Comparer les observations, pas les rumeurs.',scenes:['temoins','abords'],refs:['animal']},
      {key:'origine',kind:'objective',parent:'mandat',title:'Identifier ce qui peut être confirmé',playerText:'Repérer les indices depuis les accès autorisés.',scenes:['abords','rencontre'],refs:['hilde']},
      {key:'rapport',kind:'objective',parent:'mandat',title:'Informer les habitants',playerText:'Transmettre les faits et les limites de l’observation.',scenes:['rencontre','rapport'],refs:['dervik','mandat']},
    ],
  },
  {
    id:'scn-chemins-premieres-eaux',title:'Sur les chemins des Premières Eaux',format:'campaign',duration:'2–3 séances',levelMin:2,levelMax:4,
    region:'Dornaël · Brumecaille · Clair-Reflet',tags:['Enquête','Villages','Ingénierie'],image:'../media/regions/trois-fleuves.webp',alt:'Rivières et montagnes du royaume',
    summary:'Les plaintes autour d’une fontaine révèlent des relevés saisonniers discordants. De village en village, les aventuriers aident les habitants à reconstituer les besoins réels du bassin.',
    hook:'Odrun demande un relevé d’usages avant une consultation publique. Irméa remarque que des copies saisonnières ne concordent pas.',
    notes:'Mini-aventure transversale publique, adaptation des fiches AUBE-012-Q-FONTAINE, AUBE-011-OBSERVATOIRE, AUBE-011-BRUMECAILLE et AUBE-011-CLAIR-REFLET. Le MJ décide si les contradictions tiennent à un horaire, à une recopie, à un changement d’usage ou à un intérêt déclaré ; aucun Déchu, crime ou magie n’est imposé. Le voyage est thématique, sans tracé homologué. Les PJ ne manipulent pas d’ouvrages.',
    outcomes:'Une synthèse étayée, une consultation et un accord révisable, ou une demande d’étude indépendante. Honoraires par étape et initiation aux relevés, artisanat ou accueil.',
    cards:[
      {key:'odrun',kind:'npc',name:'Odrun Verre-de-Pluie',description:'Thermier et médiateur des petits usages.',details:{posture:'Allié / rédemption',role:'Interlocuteur des villages',motivation:'Préserver les usages ordinaires.',relations:'AUBE-012-P-ODRUN'}},
      {key:'irmea',kind:'npc',name:'Irméa Bleu-Bassin',description:'Arpenteuse et mémorialiste des crues.',details:{posture:'Allié / rédemption',role:'Chercheuse de l’Observatoire',motivation:'Distinguer les données comparables des impressions.',relations:'AUBE-011-PERSONNES-NOUVELLES'}},
      {key:'yrsa',kind:'npc',name:'Yrsa Veine-de-Pluie',description:'Habitante de Brumecaille attentive aux droits aval.',details:{posture:'Neutre / indéterminé',role:'Interlocutrice des habitants',motivation:'Faire entendre les besoins du village.',relations:'AUBE-011-BRUMECAILLE'}},
      {key:'torrik',kind:'npc',name:'Torrik des Bains',description:'Intendant des bains de Clair-Reflet.',details:{posture:'Neutre / indéterminé',role:'Intendant',motivation:'Concilier coûts et accès résident.',relations:'AUBE-011-CLAIR-REFLET'}},
      {key:'mandat',kind:'quest',name:'Le partage des eaux',description:'Écouter les communautés, retrouver les relevés et préparer une décision éclairée.',details:{hook:'Une fontaine et des relevés discordants.',objective:'Recueillir des preuves indépendantes et une synthèse.',outcomes:'Accord, étude ou révision des usages.',reward:'Honoraires et stage d’observation.'}},
    ],
    scenes:[
      {key:'fontaine',title:'Les besoins du village',description:'Odrun écoute la plainte des usagers d’un point d’eau.',notes:'Présenter trois usages légitimes : élevage, familles, voyageurs. Les PJ établissent les questions et la liste des interlocuteurs.',refs:['odrun','mandat']},
      {key:'releves',title:'Les deux versions',description:'Irméa vous montre deux copies de relevés qui ne concordent pas.',notes:'Le même indice vient d’une comparaison des dates, d’un témoin ou de la copie conservée. Pas de preuve magique automatique.',refs:['irmea','mandat']},
      {key:'brumecaille',title:'Les voix de Brumecaille',description:'Yrsa vous attend à La Marmite sous la Brume.',notes:'Les habitants expliquent leurs besoins et les usages saisonniers. Les horaires et conditions doivent être vérifiés par les personnes responsables.',refs:['yrsa','mandat']},
      {key:'clair-reflet',title:'Les bains et les familles',description:'Torrik souhaite maintenir un accès abordable aux bains du village.',notes:'Comparer les besoins de séjour et de service. Les PJ peuvent obtenir des observations par discussion ou registre autorisé ; aucun itinéraire précis n’est fixé.',refs:['torrik','mandat']},
      {key:'conseil',title:'La Chambre des Deux Bassins',description:'Une audience réunit les personnes concernées et les responsables.',notes:'Laisser les PJ présenter les éléments, les incertitudes et les alternatives. Le Conseil des Sources décide dans ses compétences ; aucun monopole ne découle du scénario.',refs:['odrun','irmea','yrsa','torrik','mandat']},
      {key:'retour',title:'Une source, plusieurs chemins',description:'Les communautés reçoivent un compte rendu de la consultation.',notes:'Conclure selon les décisions de table. Proposer un contact, un stage, des honoraires ou une deuxième enquête conforme aux règles existantes.',refs:['odrun','mandat']},
    ],
    routes:[['fontaine','releves','Demander les relevés'],['releves','brumecaille','Entendre le village'],['releves','clair-reflet','Entendre les thermiers'],['brumecaille','clair-reflet','Compléter les observations'],['clair-reflet','brumecaille','Compléter les observations'],['brumecaille','conseil','Préparer l’audience'],['clair-reflet','conseil','Préparer l’audience'],['conseil','retour','Restituer les conclusions']],
    steps:[
      {key:'plaintes',kind:'objective',parent:'mandat',title:'Identifier les besoins des usagers',playerText:'Consigner les besoins sans présumer un droit exclusif.',scenes:['fontaine','brumecaille','clair-reflet'],refs:['odrun','yrsa','torrik']},
      {key:'deux-copies',kind:'clue',parent:'mandat',title:'Deux copies discordantes',playerText:'Les dates et conditions des mesures ne concordent pas.',notes:'Vérifier le contexte du relevé, retrouver un témoin ou une copie sans inventer l’explication.',scenes:['releves','brumecaille'],refs:['irmea']},
      {key:'habitants',kind:'objective',parent:'mandat',title:'Entendre les deux villages',playerText:'Comparer les témoignages et usages de Brumecaille et Clair-Reflet.',scenes:['brumecaille','clair-reflet'],refs:['yrsa','torrik']},
      {key:'audience',kind:'objective',parent:'mandat',title:'Préparer une audience documentée',playerText:'Restituer les observations, les incertitudes et les solutions possibles.',scenes:['conseil','retour'],refs:['odrun','mandat']},
    ],
  },
];

export const SCENARIOS = source.map(spec => ({
  id: spec.id, title: spec.title, format: spec.format, duration: spec.duration, levelMin: spec.levelMin,
  levelMax: spec.levelMax, region: spec.region, tags: spec.tags, image: spec.image, alt: spec.alt,
  summary: spec.summary, bundle: makeScenario(spec),
}));

const coreFields = ['id', 'kind', 'name', 'description', 'notes', 'state', 'details', 'parentId', 'links'];
const safePrefix = id => `partage-${id.toLowerCase().replace(/[^a-z0-9-]/g,'-').replace(/^-+|-+$/g,'').slice(-36)}`;
export function exportScenario(campaign, adventureId, { includeNotes = false } = {}) {
  const library = campaign?.[CREATIONS_KEY] ?? [];
  const main = library.find(entry => entry.id === adventureId && entry.kind === 'adventure');
  if (!main) throw new Error('Choisissez une aventure de cette campagne.');
  const scenes = campaign.scenes.filter(scene => scene[ADVENTURE_SCENE_KEY]?.adventureId === adventureId);
  if (!scenes.length) throw new Error('Préparez les scènes de cette aventure dans la Fresque avant de la partager.');
  if (scenes.length > 12) throw new Error('Un fichier d’aventure contient au maximum 12 scènes. Partagez le reste dans une autre aventure.');
  const prefix = safePrefix(main.id);
  const linked = library.filter(entry => main.links.includes(entry.id) && entry.kind !== 'adventure');
  const selected = [main, ...linked];
  const ids = new Map(selected.map((entry, i) => [entry.id, `creation-${prefix}-${i+1}`]));
  const sceneIds = new Map(scenes.map((scene, i) => [scene.id, `scene-${prefix}-${i+1}`]));
  const omitted = new Set();
  const publicRefs = refs => refs.filter(id => !ids.has(id) && !id.startsWith('creation-'));
  const referenceNote = refs => {
    const codes = publicRefs(refs);
    return codes.length ? `\nRéférences du catalogue (codes) : ${codes.join(', ')}` : '';
  };
  const creations = selected.map(entry => {
    const c = Object.fromEntries(coreFields.map(key => [key, copy(entry[key])]));
    c.id = ids.get(entry.id); c.state = 'ready';
    c.parentId = ids.get(entry.parentId) ?? null;
    c.notes = (includeNotes ? c.notes : '') + referenceNote(entry.links);
    const extraLinks = entry.links.filter(id => !ids.has(id));
    extraLinks.forEach(id => omitted.add(id));
    c.links = entry.links.filter(id => ids.has(id) && id !== entry.id).map(id => ids.get(id));
    return c;
  });
  const serializedScenes = scenes.map(scene => {
    const refs = scene[ADVENTURE_SCENE_KEY].referenceIds ?? [];
    refs.filter(id => !ids.has(id)).forEach(id => omitted.add(id));
    return {
      id: sceneIds.get(scene.id), title: scene.title, description: scene.description,
      privateNotes: (includeNotes ? scene.privateNotes : '') + referenceNote(refs),
      referenceIds: refs.filter(id => ids.has(id) && id !== adventureId).map(id => ids.get(id)),
    };
  });
  const links = (campaign[FRESQUE_LINKS_KEY] ?? []).filter(link => sceneIds.has(link.fromId) && sceneIds.has(link.toId))
    .map((link, i) => ({ id: `branche-${prefix}-${i+1}`, fromId: sceneIds.get(link.fromId), toId: sceneIds.get(link.toId), label: link.label }));
  const selectedSteps = questSteps(campaign).filter(step => ids.has(step.questId) || step.questId === null && step.sceneIds.some(id => sceneIds.has(id)));
  const stepIds = new Map(selectedSteps.map((step, i) => [step.id, `quest-step-${prefix}-${i+1}`]));
  const steps = selectedSteps.map(step => ({
    id: stepIds.get(step.id), kind: step.kind, questId: ids.get(step.questId) ?? null, title: step.title,
    playerText: step.playerText, notes: includeNotes ? step.notes : '', sceneIds: step.sceneIds.filter(id => sceneIds.has(id)).map(id => sceneIds.get(id)),
    references: step.references.flatMap(ref => {
      if (ref.scope === 'catalogue') return [copy(ref)];
      const id = ids.get(ref.id) ?? stepIds.get(ref.id);
      if (!id) { omitted.add(ref.id); return []; }
      return [{id, scope:'campaign'}];
    }),
  }));
  const bundle = readAdventurePackage(JSON.stringify({ format: FORMAT, version: 2,
    source: { id: prefix, version: 1, reference: `Partage MJ · ${main.name}`.slice(0,160) },
    adventureId: ids.get(adventureId), creations, scenes: serializedScenes, links, steps }));
  return { bundle, omitted: omitted.size };
}
