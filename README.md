# La Pâtisserie

Mods indépendants pour Minecraft Java. Les guides actuels ciblent **Fabric 1.20.1**.

| Documentation | Contenu |
| --- | --- |
| [Versions et compatibilité](versions/README.md) | Choisir le mod, sa version, la version de Minecraft et le chargeur |
| [Guides utilisateur](guides/README.md) | Jouer, configurer un serveur et résoudre les problèmes courants |
| [Tutoriels API](api/README.md) | Intégrer Sucre et Miettes dans un mod Java |
| [Personnalisation des ressources](ressources/README.md) | Modifier textures, couleurs, sons, traductions et données avec des packs d’exemple |

**Aucun JAR n’est publié pour le moment.** Les guides décrivent les fonctionnalités disponibles en développement.

## Mods

| Mod | Rôle | Installation | Guide |
| --- | --- | --- | --- |
| [Gaufre](guides/gaufre.md) | Régions et protection des zones | Serveur | [Protéger une zone](guides/gaufre.md) |
| [Brioche](guides/brioche.md) | Soif, endurance et température corporelle | Client et serveur | [Gérer ses premières jauges](guides/brioche.md) |
| [Sorbet](guides/sorbet.md) | Météo, saisons et climat | Serveur | [Lire le climat local](guides/sorbet.md) |
| [Cannelle](guides/cannelle.md) | Ambiances visuelles et sonores | Client | [Régler les ambiances](guides/cannelle.md) |
| [Biscuit](guides/biscuit.md) | Boutiques de joueurs et boutiques administratives | Serveur | [Créer sa boutique](guides/biscuit.md) |
| [Miettes](guides/miettes.md) | Butin et points de fouille | Serveur | [Préparer un premier butin](guides/miettes.md) |
| [Bavoir](guides/bavoir.md) | Modération et administration | Serveur | [Consulter une sanction](guides/bavoir.md) |
| [Sucre](guides/sucre.md) | Services communs aux mods | Intégré | [Vérifier l’intégration](guides/sucre.md) |
| Caramel | Économie | À confirmer | En préparation |
| Mille-feuille | Factions et organisations | À confirmer | En préparation |
| Sucette | Communication et vocal de proximité | À confirmer | En préparation |
| Tisane | Soins et système médical | À confirmer | En préparation |

## Installation

Pour Minecraft Java **1.20.1 avec Fabric**, suivez ces étapes. Pour toute autre cible, consultez les prérequis de sa publication.

1. Vérifiez dans le tableau si le mod doit être installé sur le serveur, sur le client ou sur les deux.
2. Préparez chaque instance concernée avec Java 17, [Fabric Loader](https://fabricmc.net/use/) 0.19.3 ou plus récent et [Fabric API pour Minecraft 1.20.1](https://modrinth.com/mod/fabric-api/versions?g=1.20.1).
3. Une fois la version publiée, sauvegardez le monde et arrêtez l’instance. Placez le JAR du mod et celui de Fabric API dans le dossier `mods/` sans les décompresser. Retirez les anciennes versions du même mod.
4. Redémarrez avec Fabric. En cas d’erreur, vérifiez les versions indiquées dans `logs/latest.log`.

Les mods qui utilisent Sucre l’intègrent directement. Vous n’avez rien à installer séparément pour cette bibliothèque.

## Versions

Le [tableau de compatibilité](versions/README.md) répertoriera chaque distribution séparément avec ses guides et sa [Release GitHub](https://github.com/LaPatisserieFR/mods/releases). Deux versions du même mod pourront coexister pour une même version de Minecraft, et une version du mod pourra cibler plusieurs versions du jeu.
