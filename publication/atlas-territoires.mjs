import { orinorEntries, orinorRegions } from './orinor-atlas-data.mjs';

import { fichesPubliques } from './univers-public.mjs';

const geography = new Map(fichesPubliques.filter(f=>f.geographie).map(f=>[f.id,f.geographie]));
const territories = new Map([['orinor','Saint Royaume d’Orinor']]);
for (const geo of geography.values()) territories.set(geo.territoire,geo.nomTerritoire);
const places = new Map(orinorEntries.map(entry => [entry.id, entry]));
const terroirs = new Set(['ATL-VAU-001','ATL-BRE-001','ATL-SOL-001','ATL-ELS-001','ATL-SSA-001','ATL-ARV-001']);
const kingdom = new Set(['ATL-ORI-001','ATL-ORG-001', ...terroirs, ...places.keys()]);
const orinorRegion = region => region === 'ORI-CIT-000' ? 'capital' : region;

export function inTerritory(entry, filters) {
  if (!filters.territoire) return true;
  const region = filters.territoire === 'orinor' ? orinorRegion(filters.region) : filters.region;
  const geo = geography.get(entry.id);
  if (geo) {
    const dossierRegion = geo.territoire === 'orinor' ? orinorRegion(geo.region) : geo.region;
    return filters.territoire === geo.territoire &&
      (!region || region === dossierRegion || filters.region === entry.id) &&
      (!filters.kind || filters.kind === geo.type) && !filters.status;
  }
  if (filters.territoire !== 'orinor') return false;
  if (!kingdom.has(entry.id)) return false;
  const place = places.get(entry.id);
  if (region === 'capital' && entry.id !== 'ORI-CIT-000') return false;
  if (region && region !== 'capital' && ![place?.id, place?.regionId].includes(region)) return false;
  if (filters.kind && (terroirs.has(entry.id) ? 'terroir' : place?.kind) !== filters.kind) return false;
  if (filters.status && place) {
    const retained = place.approvedName || place.approvedRole || place.hasConfirmedFoundation;
    return filters.status === (retained ? 'retained' : 'proposed');
  }
  return !filters.status;
}

export function setupTerritories(onChange) {
  const form = document.getElementById('filters');
  const controls = new Map();
  function select(key, label, options) {
    const wrapper = document.createElement('label');
    wrapper.textContent = label;
    const input = document.createElement('select');
    input.name = key;
    for (const [value, title] of options) input.add(new Option(title, value));
    wrapper.append(input);
    form.insertBefore(wrapper, form.querySelector('button'));
    controls.set(key, input);
    input.addEventListener('change', () => {
      if (key === 'territoire') for (const [name, control] of controls) if (name !== key) control.value = '';
      updateVisibility();
      onChange();
    });
  }
  function updateVisibility() {
    for (const [key, control] of controls) {
      if (key === 'territoire') continue;
      const territory = controls.get('territoire').value;
      if (key === 'region') {
        const regions = territory === 'orinor' ? orinorRegions.map(r=>[r.id,r.name]) : [];
        for (const f of fichesPubliques) if (f.geographie?.territoire === territory && f.geographie.type === 'region') regions.push([f.id,f.name]);
        if (territory === 'orinor') regions.push(['capital','Orélys et sa couronne']);
        const previous = control.value;
        control.replaceChildren(new Option('Toutes les régions',''), ...regions.map(([id,title])=>new Option(title,id)));
        if (regions.some(([id]) => id === previous)) control.value = previous;
      }
      control.parentElement.hidden = !territory || (key === 'status' && !control.value) || (key === 'region' && control.options.length === 1);
    }
  }
  select('territoire','Territoire',[['','Tous les territoires'],...territories]);
  select('region','Région',[['','Toutes les régions'], ...orinorRegions.map(item => [item.id,item.name]),['capital','Orélys et sa couronne']]);
  select('kind','Type de fiche',[['','Tous les types'],['region','Régions'],['city','Cités'],['locality','Localités'],['terroir','Terroirs'],['lore','Vie et aventures'],['guide','Guide de voyage']]);
  select('status','Filtre du lien historique',[['','Tous'],['retained','Nom ou rôle retenu'],['proposed','Nom proposé']]);
  function read(params) {
    for (const [key, control] of controls) {
      if (key === 'region') updateVisibility();
      const rawValue = params.get(key);
      const value = key === 'region' && params.get('territoire') === 'orinor' ? orinorRegion(rawValue) : rawValue;
      control.value = [...control.options].some(o => o.value === value) ? value : '';
    }
    updateVisibility();
  }
  read(new URLSearchParams(location.search));
  return {read, state: () => Object.fromEntries(Array.from(controls, ([key, control])=>[key, control.value]))};
}
