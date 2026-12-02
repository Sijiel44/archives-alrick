export const COLLECTIONS = Object.freeze({
  naturelle: 'Faune naturelle', merveilleuse: 'Faune merveilleuse', failles: 'Créatures des Failles',
  monstres: 'Monstres et prédateurs', feerique: 'Êtres féeriques', esprits: 'Morts-vivants et esprits',
  draconique: 'Créatures draconiques', mythologique: 'Créatures mythologiques',
  artificielle: 'Créations artificielles', exceptionnelle: 'Existences exceptionnelles',
});
export const FAILLES = Object.freeze({ EXPEDITION: 'Expédition', INCURSION: 'Incursion', COSMIQUE: 'Déchirure cosmique' });
export const HABITATS = Object.freeze({
  aquatique: 'Eaux et berges', foret: 'Forêts et sous-bois', ouvert: 'Prairies et terres ouvertes', montagne: 'Montagnes et cols',
  souterrain: 'Grottes et souterrains', habite: 'Villages et ouvrages', littoral: 'Littoraux et marais salés', confins: 'Confins et plans',
});
export const ROLES = Object.freeze({ offensif: 'Offensif', defensif: 'Défensif', soutien: 'Soutien' });
export const ARCHETYPES = Object.freeze({ faune: 'Faune', predateur: 'Prédateur', gardien: 'Gardien', mystique: 'Mystique', colosse: 'Colosse' });

// Ces trois anciens identifiants désignent les mêmes individus que les dossiers INDC-ER.
export const BESTIARY_ALIASES = Object.freeze({
  'gardien-des-salines': 'INDC-ER-001', 'renarde-de-brume': 'INDC-ER-002', 'heron-des-lanternes': 'INDC-ER-003',
});
const guides = new Set(['atelier-bestiary-5d6', 'bestiaire-villages-sept-cites', 'bestiaire-evolutif-25', 'dragons-et-souverainetes']);
export const isCreatureReference = id => typeof id === 'string' && !guides.has(id);

function reference(collections, habitats, archetype, role, niveau, min, max) {
  return { collections, habitats, profil: { archetype, role, niveau, min, max } };
}

// Repères de jeu proposés. Le comportement et le milieu viennent de la fiche portant ce code.
const references = {
  'ESP-ER-001': reference(['naturelle'], ['aquatique', 'habite'], 'faune', 'soutien', 1, 1, 2),
  'ESP-ER-002': reference(['naturelle'], ['aquatique', 'foret'], 'faune', 'soutien', 1, 1, 2),
  'ESP-ER-003': reference(['naturelle'], ['souterrain', 'habite'], 'faune', 'soutien', 1, 1, 1),
  'ESP-ER-004': reference(['naturelle'], ['aquatique', 'ouvert'], 'gardien', 'defensif', 4, 3, 6),
  'ESP-ER-007': reference(['naturelle'], ['habite'], 'faune', 'soutien', 1, 1, 2),
  'ESP-ER-021': reference(['feerique', 'merveilleuse'], ['foret', 'aquatique'], 'faune', 'soutien', 2, 1, 4),
  'INDC-ER-001': reference(['artificielle', 'merveilleuse'], ['aquatique'], 'gardien', 'defensif', 5, 4, 7),
  'INDC-ER-002': reference(['merveilleuse'], ['aquatique'], 'faune', 'soutien', 2, 1, 4),
  'INDC-ER-003': reference(['merveilleuse'], ['aquatique', 'habite'], 'faune', 'soutien', 2, 1, 4),
  'bestiaire-cerf-des-brumes-froides': reference(['naturelle'], ['foret', 'montagne'], 'gardien', 'defensif', 4, 3, 6),
  'bestiaire-chasses-faim': reference(['monstres'], ['montagne', 'foret'], 'predateur', 'offensif', 4, 3, 6),
  'bestiaire-garde-cendre': reference(['artificielle'], ['habite'], 'gardien', 'defensif', 9, 7, 11),
  'bestiaire-lamproie-de-nacre': reference(['monstres'], ['aquatique', 'souterrain'], 'predateur', 'offensif', 5, 3, 7),
  'bestiaire-mache-rune': reference(['monstres'], ['habite', 'souterrain'], 'predateur', 'offensif', 5, 3, 7),
  'bestiaire-ver-des-frontieres': reference(['monstres'], ['ouvert'], 'colosse', 'offensif', 18, 15, 21),
};

const level = value => Number.isInteger(value) && value >= 1 && value <= 25;
const known = (value, values) => typeof value === 'string' && Object.hasOwn(values, value);
export function validBestiaryMetadata(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const taxonomies = { collections: COLLECTIONS, habitats: HABITATS, failles: FAILLES };
  for (const [key, entries] of Object.entries(value)) {
    if (key === 'profil') {
      if (entries === null) continue;
      if (!entries || typeof entries !== 'object' || Array.isArray(entries) ||
          Object.keys(entries).length !== 5 || !level(entries.min) || !level(entries.max) || !level(entries.niveau) ||
          entries.min > entries.niveau || entries.niveau > entries.max || !known(entries.archetype, ARCHETYPES) ||
          !known(entries.role, ROLES)) return false;
    } else if (!Object.hasOwn(taxonomies, key) || !Array.isArray(entries) ||
        entries.some(entry => !known(entry, taxonomies[key])) || new Set(entries).size !== entries.length) return false;
  }
  return true;
}

const habitatWords = {
  aquatique: /lande humide|\bmares?\b|\beaux?\b|rivi[eè]res?|ruisseau|berges?|[ée]tang|\bgu[ée]s?\b|moulin|saulaie|\blacs?\b|canaux|vannag|zone humide|vase|mara[iî]s/i,
  foret: /bois|for[êe]t|sous.bois|canop[ée]e|lisi[eè]r|aulnaie|pin[èe]de|ch[êe]naie|souch/i,
  ouvert: /prairie|lande|plaine|p[âa]tur|clairi[èe]re|terrain ouvert|toundra|d[ée]sert|stepp/i,
  montagne: /montagn|vall[ée]e|col[ s,]|altitude|cimes|falais|versant|escarpement/i,
  souterrain: /grotte|cavern|galerie|souterrain|mine[ s,]|cave[ s,]|cellier|gypse|siphon/i,
  habite: /village|verger|ouvrage|moulin|jardin|muret|ville|puits|forge|citerne|chenal|vannag/i,
  littoral: /salin|littoral|estuair|c[ôo]tes?|marais sal[ée]|oc[ée]an|bord de mer/i,
  confins: /astral|onirique|cosmiqu|confins|plan[s]? de|[ée]th[ée]r/i,
};

export function bestiaryMetadata(id, declared, habitat = '') {
  const canonical = Object.hasOwn(BESTIARY_ALIASES, id) ? BESTIARY_ALIASES[id] : id;
  const inferred = Object.fromEntries(Object.entries(habitatWords).filter(([, pattern]) => pattern.test(habitat)).map(([key]) => [key, true]));
  if (id.startsWith('BEST-ER-009-')) inferred.foret = true;
  if (id.startsWith('BEST-ER-010-')) inferred.souterrain = true;
  const base = {
    collections: id.startsWith('ESP-MAG-') ? ['merveilleuse'] : [],
    habitats: Object.keys(inferred), failles: [], profil: null,
  };
  const preset = Object.hasOwn(references, canonical) ? references[canonical] : undefined;
  return { ...base, ...preset, ...(validBestiaryMetadata(declared) ? declared : {}) };
}

export function bestiaryChoice(value, preset) {
  const candidate = typeof value?.niveau === 'string' && /^[0-9]{1,2}$/.test(value.niveau) ? Number(value.niveau) : value?.niveau;
  return {
    niveau: level(candidate) ? candidate : preset?.niveau ?? 1,
    archetype: known(value?.archetype, ARCHETYPES) ? value.archetype : preset?.archetype ?? 'faune',
    role: known(value?.role, ROLES) ? value.role : preset?.role ?? 'offensif',
  };
}

export function matchesBestiary(meta, filter) {
  if (filter.collection && !meta?.collections.includes(filter.collection)) return false;
  if (filter.habitat && !meta?.habitats.includes(filter.habitat)) return false;
  if (filter.faille && (filter.faille === 'indetermine' ? !meta || meta.failles.length : !meta?.failles.includes(filter.faille))) return false;
  if (filter.role && meta?.profil?.role !== filter.role) return false;
  if (!filter.niveau) return true;
  if (filter.niveau === 'simulation') return Boolean(meta) && !meta.profil;
  const wanted = Number(filter.niveau);
  return level(wanted) && Boolean(meta?.profil && meta.profil.min <= wanted && wanted <= meta.profil.max);
}

export function bestiaryIndexRows(entries, previous = [], habitats = new Map()) {
  const byId = new Map(previous.map(entry => [entry.id, entry.bestiaire]));
  return entries.filter(entry => entry.category === 'bestiaire' && isCreatureReference(entry.id)).map(entry => ({
    id: entry.id, title: entry.title, description: (entry.description ?? '').slice(0, 1500),
    bestiaire: bestiaryMetadata(entry.id, entry.bestiaire ?? byId.get(entry.id), habitats.get(entry.id) || entry.description),
  }));
}

let catalogue;
export function publicBestiaryIndex() {
  catalogue ??= fetch(new URL('./bestiaire-index.json', import.meta.url))
    .then(response => response.ok ? response.json() : null)
    .then(entries => new Map(Array.isArray(entries) ? entries.map(entry => [entry.id, entry]) : []))
    .catch(() => new Map());
  return catalogue;
}
