[La Pâtisserie](../README.md) / Miettes

# Miettes

Créez des tables de butin et des blocs à fouiller.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 4.1.1-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/miettes-v4.1.1-alpha.1-mc1.20.1-fabric/miettes-fabric-1.20.1-4.1.1-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/miettes-v4.1.1-alpha.1-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

## Préparer un premier butin

1. Avec le niveau opérateur 2 ou les droits `miettes.admin.*`, consultez `/miettes category list`. Choisissez un identifiant libre.
2. Pour une catégorie contenant une à trois pommes, tapez `/miettes category create weighted exemple:verger minecraft:apple 1 1 3`.
3. Vérifiez le résultat avec `/miettes category show exemple:verger` puis `/miettes validate`. La catégorie ne distribue rien tant qu’elle n’est pas associée à une source.
4. Posez un bloc de décor, regardez-le et tapez `/miettes source prop-search set exemple:verger 1 9 PT10M`.
5. Faites un clic droit sur le bloc : un inventaire s’ouvre avec les pommes. Une fois fermé, le bloc se fouille de nouveau après 10 minutes, pour tous les joueurs. Ce qui reste dedans est perdu.

Dans cette commande, `1` est le nombre de tirages et `9` la taille de l’inventaire : 9, 18, 27, 36, 45 ou 54. Le délai s’écrit `PT30S`, `PT10M`, `PT1H` ou `P1D` (30 secondes, 10 minutes, 1 heure, 1 jour).

Pour ajouter un objet à la catégorie : `/miettes category entry add weighted exemple:verger minecraft:carrot 1 1 2`. Les trois nombres sont le poids, le minimum et le maximum.

## Choisir une source

Ces commandes commencent par `/miettes source`.

| Source | Effet | Commande |
| --- | --- | --- |
| `PROP_SEARCH` | Fouiller le bloc regardé, à cette position seulement | `prop-search set <catégorie> <tirages> <taille> <délai>` |
| `BLOCK_SEARCH` | Fouiller tous les blocs d’un type | `block-search set <bloc> <catégorie> <tirages> <taille> <délai>` |
| `BLOCK_BREAK` | Remplacer les objets d’un bloc cassé | `block-break set <bloc> <catégorie> <tirages>` |
| `ENTITY_DEATH` | Remplacer les objets d’une créature tuée | `entity-death set <entité> <catégorie> <tirages>` |
| `FISHING_CATCH` | Remplacer les prises de pêche | `fishing-catch set <catégorie> <tirages>` |

`/miettes source list` liste les sources et `/miettes inspect` montre celles du bloc regardé. Pour en retirer une, remplacez `set` et la suite par `remove`, suivi du bloc ou de l’entité pour `block-search`, `block-break` et `entity-death`.

## Blocs posés par les joueurs

Avec une source `BLOCK_SEARCH`, un bloc posé en survie ne se fouille pas : un tonneau posé reste un vrai rangement. Pour installer du décor fouillable, posez-le en créatif. Les sources `PROP_SEARCH` ne sont pas concernées.

Les blocs posés avant la version 4.1.1 restent fouillables, car rien ne les distingue du décor. Il en va de même des blocs posés avant d’ajouter leur type à une source : si vous configurez `minecraft:barrel`, les tonneaux de rangement déjà posés deviennent fouillables et leur contenu n’est plus accessible. Videz-les d’abord, puis cassez-les et reposez-les en survie.

## Points de fouille dans une zone protégée

Un joueur peut fouiller un bloc seulement s’il a le droit d’interagir avec lui. Dans une région protégée, par exemple avec [Gaufre](gaufre.md), les autres joueurs voient « Cette zone est protégée. ». Sans mod de protection, tout le monde peut fouiller.

Pour ouvrir un point de fouille à tous avec Gaufre, créez une petite région enfant autour du bloc. Autorisez-y les autres joueurs :

- coffre, tonneau et autres conteneurs : `/gaufre rule <région> containers other allow` ;
- bloc décoratif : `/gaufre rule <région> mechanisms other allow`.

## Langue

Les messages suivent la langue du jeu de chaque joueur, en français ou en anglais. Les autres langues et la console reçoivent l’anglais.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
