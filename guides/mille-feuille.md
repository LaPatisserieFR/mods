[La Pâtisserie](../README.md) / Mille-feuille

# Mille-feuille

Créez des organisations (État, police, entreprise, gang…) avec des membres, des grades et des permissions.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 0.1.0-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/mille-feuille-v0.1.0-alpha.1-mc1.20.1-fabric/mille-feuille-fabric-1.20.1-0.1.0-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/mille-feuille-v0.1.0-alpha.1-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

Tout se fait par commandes. `/orga` est le raccourci de `/mille-feuille` ; si un autre mod possède déjà `/orga`, utilisez le nom complet.

## Rejoindre une organisation

| Commande | Effet |
| --- | --- |
| `/orga` | Affiche vos organisations, vos grades et vos invitations |
| `/orga liste` | Liste les organisations visibles |
| `/orga fiche <orga>` | Affiche la fiche d’une organisation |
| `/orga accepter <orga>`, `/orga refuser <orga>` | Répond à une invitation |
| `/orga quitter <orga>` | Quitte l’organisation |

`<orga>` est l’identifiant de l’organisation, proposé par la complétion : « Police municipale » devient `police-municipale`.

## Créer une organisation

Par défaut, seul le staff crée des organisations.

1. Créez-la : `/orga admin creer aucun Police`. `aucun` veut dire sans type.
2. Nommez son chef : `/orga chef police Alice`.
3. Alice invite ses membres : `/orga inviter police Bob 12h`. Sans durée, l’invitation reste valable 7 jours.
4. Bob accepte : `/orga accepter police`.

Pour une organisation dans une autre, le chef tape `/orga sous-orga police aucun Police municipale`. Le staff peut aussi déplacer une organisation existante avec `/orga admin parent <orga> <parent>`.

## Gérer les grades

Le chef a tous les droits. Les autres grades reçoivent des permissions une par une.

| Commande | Effet |
| --- | --- |
| `/orga grades <orga>` | Liste les grades |
| `/orga grade creer <orga> <nom>` | Crée un grade |
| `/orga grade monter <orga> <grade>`, `descendre` | Change son rang |
| `/orga grade permission <orga> <grade> <permission> <oui\|non>` | Donne ou retire une permission |
| `/orga nommer <orga> <joueur> <grade>` | Change le grade d’un membre |

Permissions d’un grade : `inviter`, `exclure`, `nommer`, `grades`, `fiche`, `sous-orgas` et `regions`. Un membre ne gère que les grades en dessous du sien et ne donne pas une permission qu’il n’a pas.

## Confier une région

Il faut [Gaufre](gaufre.md) **0.3.0-alpha.1 ou plus récent**. Avec une version plus ancienne, les droits s’enregistrent mais n’ont pas d’effet en jeu.

1. Délimitez la région avec Gaufre, par exemple `commissariat`.
2. Attribuez-la : `/orga admin region attribuer overworld:commissariat police`. Le chef peut alors tout y faire.
3. Le chef choisit les droits de chaque grade : `/orga region grade police overworld:commissariat membre portes oui`.
4. Il peut ouvrir une action à une sous-organisation : `/orga region ouvrir police overworld:commissariat police-municipale entrer oui`.

Actions : `casser`, `poser`, `coffres`, `portes`, `mecanismes`, `entites`, `entrer`, ou `tout`. Une organisation ajoute des droits à ceux des visiteurs, elle n’en retire pas. Par défaut, Gaufre laisse tout le monde entrer dans une région et y frapper les entités : pour réserver l’entrée, tapez aussi `/gaufre rule commissariat entry other deny`.

Le staff garde la main avec `/orga admin region regle <région> <action> <réglage>` :

| Réglage | Effet |
| --- | --- |
| `libre` | L’organisation choisit |
| `interdite` | Personne dans l’organisation, même le chef |
| `tous` | Tous les membres |
| `figee` | Les choix actuels par grade ne changent plus |

`/orga region voir <orga> <région>` affiche les droits en vigueur.

## Configurer les types

Un type fixe des règles (limite par joueur, qui peut créer, visible ou privée) et les grades de départ. Aucun n’est fourni. Modifiez `config/mille-feuille/organisations.properties`, créé au premier démarrage avec un exemple en commentaire, puis tapez `/reload`.

## Permissions du serveur

| Permission | Niveau opérateur par défaut | Effet |
| --- | --- | --- |
| `mille-feuille.admin.manage` | 2 | Commandes `/orga admin` et gestion de toutes les organisations |
| `mille-feuille.player.create` | 0 | Créer une organisation d’un type ouvert aux joueurs |

## Sauvegarder

Les organisations sont dans `<monde>/data/mille-feuille/organisations.json`, avec la version précédente dans `organisations.json.bak`. Une sauvegarde du monde les contient. Si le fichier est illisible, il n’est jamais écrasé : réparez-le puis redémarrez.

## Limites connues de l’alpha

- Les essais ont été faits avec des joueurs simulés et des clients automatisés ; l’essai avec de vrais joueurs reste à faire.
- Il n’y a pas encore de menu : tout passe par les commandes.
- Le jeu solo n’a pas été essayé avec ce JAR.

## Langue

Les messages suivent la langue du jeu de chaque joueur, en français ou en anglais. Les noms des commandes sont en français.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
