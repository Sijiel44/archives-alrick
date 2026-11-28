// Adaptation des notices publiques. Les sources documentaires gardent leurs identifiants.
export function descriptionOrinor(text) {
  return text.replace(/^(?:Socle retenu ; détails proposés\. |Nom et détails proposés\. Non joué\. )/, '')
    .replace(/ Propositions non jouées, distinctes des décisions retenues\.$/, '');
}

export function texteOrinor(text) {
  return text
    .replaceAll('## Socle retenu', '## Repères du royaume')
    .replaceAll('## Développement proposé', '## Géographie et vie locale')
    .replaceAll('## Lieux à créer et à vérifier', '## Lieux à découvrir')
    .replaceAll('## À jouer — amorce jamais jouée', '## À jouer')
    .replaceAll('## Place dans le royaume et limites du canon', '## Place dans le royaume')
    .replace(/^Le cadre national d’Orinor est retenu\. Le nom de [^\n]+?ce dossier ne les inscrit pas au canon\.\r?\n/gm, '')
    .replaceAll('Les descriptions détaillées ci-dessous ne constituent pas des faits joués.', '')
    .replace(/^Tous les quartiers, paysages détaillés,[^\n]*?biographies et sources existantes\.\r?\n/gm, '')
    .replaceAll('La publication permet leur lecture et leur utilisation en jeu sans les canoniser.', '')
    .replaceAll(' — nom de lieu proposé, non attesté dans la campagne.', '')
    .replaceAll('Les détails inventés ici sont des propositions de création autonome et ne sont pas présentés comme des scènes jouées.', '')
    .replace(/\n{4,}/g, '\n\n');
}
