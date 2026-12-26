[La Pâtisserie](../README.md) / Gaufre

# Gaufre

Protégez des régions et gérez les droits de construction.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 0.3.0-alpha.2 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/gaufre-v0.3.0-alpha.2-mc1.20.1-fabric/gaufre-fabric-1.20.1-0.3.0-alpha.2.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/gaufre-v0.3.0-alpha.2-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

## Protéger une zone

1. Avec le niveau opérateur 2, tapez `/gaufre wand` pour obtenir la hache en or.
2. Marquez deux coins opposés du volume avec un clic gauche puis un clic droit. Pensez à inclure la hauteur de la construction.
3. Tapez `/gaufre create marche` puis `/gaufre info marche` pour vérifier les limites. Utilisez `/gaufre here` depuis la zone pour vérifier la région active.

Dès sa création, la région empêche les autres joueurs de casser, de poser et d’utiliser les conteneurs, les portes et les mécanismes. Elle n’a aucun propriétaire : **vous êtes bloqué aussi**, même opérateur, tant que vous ne vous êtes pas ajouté.

## Donner l’accès

1. Ajoutez un propriétaire : `/gaufre owner add marche Alex`. Il pourra gérer lui-même les membres.
2. Ajoutez un membre : `/gaufre member add marche Bob`.
3. Pour retirer quelqu’un, remplacez `add` par `remove`.

Pour intervenir partout sans être membre, un opérateur de niveau 2 tape `/gaufre bypass`. La même commande l’arrête, et une reconnexion aussi.

## Régler les droits

- **Par catégorie de joueur** : `/gaufre rule marche doors other allow` ouvre les portes à tous. Catégories : `owner`, `member`, `other`. Règles : `break`, `place`, `containers`, `doors`, `mechanisms`, `entity_damage`, `entry`.
- **Pour toute la région** : `/gaufre rule marche pvp deny` interdit le combat entre joueurs. Règles : `pvp`, `explosions`, `fire_spread`, `liquids`, `monster_spawn`.

Les valeurs sont `allow`, `deny` et `unset`, qui retire le réglage.

## Modifier ou supprimer une région

| Commande | Effet | Niveau opérateur |
| --- | --- | --- |
| `/gaufre list` | Lister les régions | 2 |
| `/gaufre redefine marche` | Remplacer les limites par la sélection | 2 |
| `/gaufre setparent <région> <parent>` | Placer une région dans une autre | 2 |
| `/gaufre delete marche confirm` | Supprimer la région | 3 |
| `/gaufre log` | Consulter le journal des changements | 3 |

## Donner des droits à une organisation

Avec [Mille-feuille](mille-feuille.md#confier-une-région), une région peut appartenir à une organisation, qui choisit ce que chaque grade peut y faire. Ces droits s’ajoutent aux règles de la région et ne retirent rien aux propriétaires ni aux membres. `/gaufre here` en tient compte ; `/gaufre info` montre seulement les règles de la région.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
