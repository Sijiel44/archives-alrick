// Conserver les favoris, les filtres et les anciennes ancres de l’Atlas régional.
const old = new URL(location.href);
const target = new URL('./bibliotheque.html', old);
target.searchParams.set('territoire', 'orinor');
if (old.hash === '#lore') target.searchParams.set('kind', 'lore');
else target.searchParams.set('category', 'atlas');
if (old.hash === '#terroirs') target.searchParams.set('kind', 'terroir');
const region = old.hash.match(/^#groupe-(ORI-REG-\d+|capitale)$/i);
if (region) target.searchParams.set('region', region[1] === 'capitale' ? 'capital' : region[1].toUpperCase());
for (const key of ['q','region','kind','status']) {
  if (old.searchParams.get(key)) target.searchParams.set(key, old.searchParams.get(key));
}
target.hash = 'recherche';
location.replace(target.href);
