[La Pâtisserie](../README.md) / Miettes

# Miettes

Créez des tables de butin et des blocs à fouiller.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 4.1.1-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/miettes-v4.1.1-alpha.1-mc1.20.1-fabric/miettes-fabric-1.20.1-4.1.1-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/miettes-v4.1.1-alpha.1-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

## Préparer un premier butin

1. Avec les droits d’administration de Miettes, consultez `/miettes category list`. Choisissez un identifiant libre.
2. Pour une catégorie contenant une à trois pommes, tapez `/miettes category create weighted exemple:verger minecraft:apple 1 1 3`.
3. Vérifiez le résultat avec `/miettes category show exemple:verger` puis `/miettes validate`. La catégorie ne distribue rien tant qu’elle n’est pas associée à une source.

## Blocs posés par les joueurs

Avec une source `BLOCK_SEARCH`, un bloc posé en survie ne se fouille pas : un tonneau posé reste un vrai rangement. Pour installer du décor fouillable, posez-le en créatif. Les sources `PROP_SEARCH` ne sont pas concernées.

Les blocs posés avant la version 4.1.1 restent fouillables, car rien ne les distingue du décor. Pour les exclure, cassez-les et reposez-les en survie.

## Points de fouille dans une zone protégée

Un joueur peut fouiller un bloc seulement s’il a le droit d’interagir avec lui. Dans une région protégée, par exemple avec [Gaufre](gaufre.md), les autres joueurs voient « Cette zone est protégée. ». Sans mod de protection, tout le monde peut fouiller.

Pour ouvrir un point de fouille à tous avec Gaufre, créez une petite région enfant autour du bloc. Autorisez-y les autres joueurs :

- coffre, tonneau et autres conteneurs : `/gaufre rule <région> containers other allow` ;
- bloc décoratif : `/gaufre rule <région> mechanisms other allow`.

## Langue

Les messages suivent la langue du jeu de chaque joueur, en français ou en anglais. Les autres langues et la console reçoivent l’anglais.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
