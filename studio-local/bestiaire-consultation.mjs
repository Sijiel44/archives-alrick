import { ARCHETYPES, ROLES, bestiaryChoice, bestiaryMetadata } from './bestiaire-reperes.mjs';

const defenseLabels = { physique: 'Physique', magie: 'Magie', mental: 'Mental' };

const element = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};

function select(label, options, current) {
  const wrapper = element('label', label);
  const field = element('select');
  for (const [key, name] of Object.entries(options)) field.add(new Option(name, key));
  field.value = current;
  wrapper.append(field);
  return { wrapper, field };
}

function showStats(host, card, sheet) {
  const values = [
    ['PV', card.pvMax], ['Mana', card.manaMax], ['Bonus d’attaque', `+${sheet.attack.statBonus + sheet.attack.masteryBonus}`],
    ['Dégâts de base', card.baseDamage], ['Pénétration', card.penetration],
    ['Physique', card.stats.physique], ['Agilité', card.stats.agilite], ['Esprit', card.stats.esprit], ['Présence', card.stats.presence],
  ];
  host.replaceChildren(...values.filter(([, value]) => value !== undefined).map(([label, value]) => {
    const pair = element('div');
    pair.append(element('dt', label), element('dd', value));
    return pair;
  }));
}

export function mountBestiaryProfile(host, entry, { studio = './', selection } = {}) {
  const metadata = bestiaryMetadata(entry.id, entry.bestiaire);
  const preset = metadata.profil;
  const initial = bestiaryChoice(selection, preset);
  const panel = element('section', undefined, 'bestiaire-profil');
  panel.setAttribute('aria-label', 'Profil de jeu 5d6');
  const title = element('h3', 'Profil de jeu 5d6');
  const origin = element('p', preset
    ? `Niveau de référence proposé ${preset.niveau} · plage habituelle ${preset.min} à ${preset.max}`
    : 'Simulation libre · niveau de référence à définir.', 'bestiaire-origin');

  const label = element('label', 'Niveau de la rencontre', 'bestiaire-niveau');
  const range = element('input');
  range.type = 'range';
  range.min = '1';
  range.max = '25';
  range.step = '1';
  range.value = initial.niveau;
  const value = element('span', String(initial.niveau), 'bestiaire-level-value');
  value.setAttribute('aria-hidden', 'true');
  const bounds = element('span', '1 à 25', 'bestiaire-bornes');
  bounds.setAttribute('aria-hidden', 'true');
  label.append(value, range, bounds);
  const archetype = select('Archétype', ARCHETYPES, initial.archetype);
  const role = select('Rôle en jeu', ROLES, initial.role);
  const selectors = element('div', undefined, 'bestiaire-options');
  selectors.append(archetype.wrapper, role.wrapper);
  const note = element('p', '', 'bestiaire-note');
  const stats = element('dl', undefined, 'bestiaire-stats');
  const defenses = element('dl', undefined, 'bestiaire-stats');
  const details = element('details');
  details.append(element('summary', 'Défenses et protections'), defenses);
  const transfer = element('a', 'Ouvrir ce profil dans le Studio', 'bestiaire-transfer');
  const rule = element('a', 'Règle d’opposition M03');
  const ruleUrl = new URL(studio, location.href);
  ruleUrl.hash = 'regle-m03';
  rule.href = ruleUrl.href;
  rule.target = '_blank';
  rule.rel = 'noopener noreferrer';
  const actions = element('div', undefined, 'bestiaire-profile-actions');
  actions.append(transfer, rule);
  const feedback = element('p', '', 'bestiaire-profil-feedback');
  feedback.setAttribute('role', 'status');
  panel.append(title, origin, label, selectors, note, stats, details, actions, feedback);
  host.replaceChildren(panel);

  let rules;
  function update() {
    const niveau = Number(range.value);
    value.textContent = niveau;
    range.setAttribute('aria-valuetext', `Niveau ${niveau}`);
    note.textContent = preset && (niveau < preset.min || niveau > preset.max)
      ? 'Variante hors de la plage habituelle proposée.'
      : 'Le niveau et l’archétype déterminent les chiffres M03.';
    const url = new URL(studio, location.href);
    url.searchParams.set('creature', entry.id);
    url.searchParams.set('niveau', String(niveau));
    url.searchParams.set('archetype', archetype.field.value);
    url.searchParams.set('role', role.field.value);
    url.hash = 'profil-bestiaire';
    transfer.href = url.href;
    if (!rules) return;
    const profile = rules.createProfile({
      name: (entry.name ?? entry.title).slice(0, 100), description: (entry.description ?? '').slice(0, 1500),
      kind: 'creature', level: niveau, archetype: archetype.field.value, role: role.field.value,
    });
    const sheet = rules.profileView(profile);
    showStats(stats, profile.card, sheet);
    defenses.replaceChildren(...sheet.defenses.map(defense => {
      const row = element('div');
      row.append(element('dt', defenseLabels[defense.kind]), element('dd', `Seuil ${defense.threshold} · absorption ${defense.absorption}`));
      return row;
    }));
  }
  range.addEventListener('input', update);
  for (const control of [archetype.field, role.field]) control.addEventListener('change', update);
  update();
  import('./atelier-bestiaire.mjs').then(module => { rules = module; update(); }).catch(() => {
    feedback.textContent = 'Le moteur 5d6 est indisponible. Rechargez la fiche pour réessayer.';
  });
}
