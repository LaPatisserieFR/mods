const mods = [
  ['gaufre','Gaufre','🧇','Serveur','Protégez des régions et gérez les droits de construction.', 'Protéger une zone',
    'Avec le niveau opérateur 2, tapez /gaufre wand pour obtenir la hache en or.',
    'Marquez deux coins opposés du volume avec un clic gauche puis un clic droit. Pensez à inclure la hauteur de la construction.',
    'Tapez /gaufre create marche puis /gaufre info marche pour vérifier les limites. Utilisez /gaufre here depuis la zone pour vérifier la région active.'],
  ['brioche','Brioche','🍞','Client et serveur','Ajoutez la soif, l’endurance et la température à la survie.', 'Gérer ses premières jauges',
    'Installez la même version sur le serveur et chez chaque joueur. Passez en survie pour voir les jauges.',
    'Sprintez puis arrêtez-vous. La barre au-dessus des raccourcis se remplit plus vite à l’arrêt. Buvez pour récupérer les gouttes au-dessus de la faim.',
    'En cas de froid, abritez-vous près d’une source de chaleur. Pour changer la difficulté, réglez preset dans config/brioche/brioche.properties sur light ou realistic puis lancez /brioche reload avec le niveau opérateur 2.'],
  ['sorbet','Sorbet','🍧','Serveur','Faites évoluer les cultures et la météo au fil des saisons.', 'Lire le climat local',
    'Rejoignez le serveur avec un client vanilla et tapez /sorbet info pour consulter les conditions locales.',
    'Changez de biome et relancez la commande. Deux climats peuvent connaître une météo différente le même jour.',
    'Pour régler le cycle, modifiez config/sorbet/sorbet.properties côté serveur puis appliquez les réglages avec /reload en tant qu’opérateur.'],
  ['cannelle','Cannelle','🍂','Client','Adaptez les sons et les effets visuels au lieu et à l’heure.', 'Régler les ambiances',
    'Installez Cannelle côté joueur. Le module serveur est facultatif pour les ambiances locales.',
    'Dans les contrôles de Minecraft, assignez une touche aux réglages de Cannelle ou ouvrez-les depuis Mod Menu.',
    'Passez de l’extérieur à une grotte et écoutez la transition. Ajustez les effets dans les réglages. Pour supprimer les secousses, mettez leur curseur à zéro.'],
  ['biscuit','Biscuit','🍪','Serveur','Ouvrez une boutique et échangez des objets entre joueurs.', 'Créer sa boutique',
    'Visez le bloc choisi pour votre boutique puis tapez /biscuit boutique creer.',
    'Garnissez votre stock et fixez un prix en objets. Le troc fonctionne même sans système monétaire.',
    'Retrouvez la boutique avec /biscuit boutique liste. Demandez à un autre joueur de tester un achat par clic simple pour échanger un seul lot.'],
  ['miettes','Miettes','🍪','Serveur','Créez des tables de butin et des blocs à fouiller.', 'Préparer un premier butin',
    'Avec les droits d’administration de Miettes, consultez /miettes category list. Choisissez un identifiant libre.',
    'Pour une catégorie contenant une à trois pommes, tapez /miettes category create weighted exemple:verger minecraft:apple 1 1 3.',
    'Vérifiez le résultat avec /miettes category show exemple:verger puis /miettes validate. La catégorie ne distribue rien tant qu’elle n’est pas associée à une source.'],
  ['bavoir','Bavoir','🛡️','Serveur','Modérez le serveur et consultez l’historique des sanctions.', 'Consulter une sanction',
    'Rejoignez le serveur avec un compte du staff disposant du niveau opérateur 2 ou du droit bavoir.sanction.history.',
    'Tapez /bavoir sanctions Alex en remplaçant Alex par le pseudo recherché. Sans pseudo, /bavoir sanctions affiche vos propres sanctions.',
    'Pour retracer les actions d’un membre du staff, utilisez /bavoir historique Alex avec le niveau opérateur 3.'],
  ['sucre','Sucre','🧊','Bibliothèque','Reliez les mods grâce à leurs services communs.', 'Vérifier l’intégration',
    'Installez les mods de jeu choisis. Ils embarquent déjà la version de Sucre dont ils ont besoin.',
    'N’ajoutez aucun JAR Sucre séparé. Fabric charge une seule copie compatible pour les mods installés.',
    'En cas de conflit, consultez logs/latest.log pour identifier les mods concernés et vérifiez leurs versions.'],
  ['caramel','Caramel','🍬','En préparation','Une économie pour les serveurs Minecraft.'],
  ['mille-feuille','Mille-feuille','🍰','En préparation','Des factions et des organisations de joueurs.'],
  ['sucette','Sucette','🍭','En préparation','La communication vocale de proximité.'],
  ['tisane','Tisane','🍵','En préparation','Des soins et un système médical.']
]
const cards = document.querySelector('#cards')
const filters = document.querySelector('#filters')
const search = document.querySelector('input')
const dialog = document.querySelector('dialog')
const article = dialog.querySelector('article')
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function status(id, side) {
  if (side === 'Bibliothèque') return 'Déjà intégré'
  if (side === 'En préparation') return 'Guide à venir'
  return versions[id]?.length ? versions[id][0].version : 'JAR à venir'
}
function filter() {
  const side = filters.querySelector('[aria-pressed=true]').textContent
  let count = 0
  for (const card of cards.children) {
    card.hidden = !(side === 'Tous' || card.dataset.side.includes(side.toLowerCase())) ||
      !normalize(card.textContent).includes(normalize(search.value.trim()))
    if (!card.hidden) count++
  }
  document.querySelector('output').textContent = count ? count + (count > 1 ? ' projets' : ' projet') : 'Aucun résultat'
}
for (const label of ['Tous','Serveur','Client','Bibliothèque','En préparation']) {
  const button = document.createElement('button')
  button.textContent = label
  button.setAttribute('aria-pressed', label === 'Tous')
  button.onclick = () => {
    filters.querySelector('[aria-pressed=true]').setAttribute('aria-pressed',false)
    button.setAttribute('aria-pressed',true)
    filter()
  }
  filters.append(button)
}
for (const [id,name,icon,side,description] of mods) {
  cards.insertAdjacentHTML('beforeend', `<a class="card" href="#${id}" data-side="${side.toLowerCase()}">
    <i aria-hidden="true">${icon}</i><small>${side}</small><h3>${name}</h3>
    <p>${description}</p><div class="row"><span>${status(id,side)}</span><b>${side==='En préparation'?'Voir la fiche':'Lire le guide'} →</b></div></a>`)
}
search.oninput = filter
filter()

function showGuide() {
  const mod = mods.find(m => '#' + m[0] === location.hash)
  if (!mod) return dialog.close()
  const [id,name,icon,side,description,title,...steps] = mod
  article.innerHTML = `<small>${side}</small><h2 id="titre">${name}</h2><p>${description}</p>
    <h3>${title || 'Préparer son installation'}</h3>
    ${title ? '<ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>' :
    '<p>Préparez une instance de test Fabric 1.20.1 avec Fabric API. Le côté d’installation et les commandes de ce projet restent à confirmer. Le tutoriel détaillé sera ajouté après validation.</p>'}
    <a href="#installation">Installation de Fabric et des mods ↓</a>`
  if (side !== 'Bibliothèque') {
    article.insertAdjacentHTML('beforeend','<h3>Versions et téléchargements</h3>')
    if (!versions[id]?.length) article.insertAdjacentHTML('beforeend','<p>Aucun JAR publié pour le moment.</p>')
    for (const {version,minecraft,file} of versions[id] || []) {
      const link = document.createElement('a')
      link.className = 'download'
      link.href = 'https://github.com/LaPatisserieFR/LaPatisserieFR.github.io/releases/download/'+encodeURIComponent(id+'-v'+version)+'/'+encodeURIComponent(file)
      link.textContent = name+' '+version+' · Fabric '+minecraft+' · Télécharger le JAR ↓'
      article.append(link)
    }
  }
  dialog.showModal()
  dialog.scrollTop = 0
}
dialog.onclose = () => {
  if (mods.some(m => '#'+m[0] === location.hash)) history.replaceState(null,'','#mods')
}
window.addEventListener('hashchange',showGuide)
showGuide()
