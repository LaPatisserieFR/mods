[La Pâtisserie](../README.md) / Sorbet

# Sorbet

Faites évoluer les cultures et la météo au fil des saisons.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 0.2.0-alpha.4 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/sorbet-v0.2.0-alpha.4-mc1.20.1-fabric/sorbet-fabric-1.20.1-0.2.0-alpha.4.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/sorbet-v0.2.0-alpha.4-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

## Lire le climat local

1. Rejoignez le serveur avec un client vanilla et tapez `/sorbet info` pour consulter les conditions locales.
2. Changez de biome et relancez la commande. Deux climats peuvent connaître une météo différente le même jour.
3. Pour régler le cycle, modifiez `config/sorbet/sorbet.properties` côté serveur puis appliquez les réglages avec `/reload` en tant qu’opérateur.

Un client vanilla dessine la pluie selon son biome. Dans un biome sans précipitations, il peut donc ne rien afficher alors que `/sorbet info` annonce de la pluie.

## Suivre les saisons

Le serveur a une seule date, qui avance à chaque aube. L’année dure 28 jours par défaut. Chaque climat a ses propres saisons : quatre en climat tempéré, deux dans les climats arctique, froid, aride et tropical.

- **Cultures** : la saison accélère ou ralentit la pousse. En climat froid ou arctique, le blé, les carottes et les autres cultures fragiles s’arrêtent pendant le long hiver. Les plants ne sont jamais détruits.
- **Neige et gel** : ils s’installent pendant la saison froide, puis fondent.

## Changer la date ou la météo

Ces commandes demandent le niveau opérateur 2 ou la permission indiquée.

| Commande | Effet | Permission |
| --- | --- | --- |
| `/sorbet date` | Affiche la date | `sorbet.admin.date` |
| `/sorbet date <jour> [année]` | Change la date | `sorbet.admin.date` |
| `/sorbet saison <climat> <saison>` | Avance le calendrier jusqu’à cette saison | `sorbet.admin.saison` |
| `/sorbet meteo <climat> <état> [secondes]` | Impose une météo dans le monde où vous êtes | `sorbet.admin.meteo` |
| `/sorbet meteo <climat> auto` | Rend la météo au cycle normal | `sorbet.admin.meteo` |

- **Climats** : `arctique`, `froid`, `tempere`, `aride`, `tropical`. Les saisons de chacun sont proposées pendant la saisie.
- **États** : `clair`, `pluie`, `orage`, `canicule`, `grand_froid`, `brouillard`, `tempete_neige`. La tempête de neige est refusée hors saison froide.

La date est commune : changer la saison d’un climat déplace aussi le calendrier des autres. `/time set` ne change pas la date. `/weather` s’applique à tous les climats du monde.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
