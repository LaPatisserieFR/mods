# La Pâtisserie

Mods pour **Minecraft Java 1.20.1 · Fabric**. Installez uniquement les mods qui vous intéressent.

[Licence 1.2](LICENCE-MODS.md) · [Installation](#installation) · [Versions](versions/README.md) · [Guides utilisateur](guides/README.md) · [API](api/README.md) · [Packs de ressources](ressources/README.md)

## Mods

Les versions alpha sont disponibles pour les essais. Leur démarrage a été vérifié ; les essais complets avec de vrais joueurs restent à faire. Utilisez une copie de votre monde.

| Mod | Fonction | Installation | Version | Téléchargement |
| --- | --- | --- | --- | --- |
| [Bavoir](guides/bavoir.md) | Modération, sanctions et historique des actions | Serveur | 1.1.1-alpha.1 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/bavoir-v1.1.1-alpha.1-mc1.20.1-fabric/bavoir-fabric-1.20.1-1.1.1-alpha.1.jar) |
| [Biscuit](guides/biscuit.md) | Boutiques admin et boutiques de joueurs | Serveur | 0.1.0-alpha.1 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/biscuit-v0.1.0-alpha.1-mc1.20.1-fabric/biscuit-fabric-1.20.1-0.1.0-alpha.1.jar) |
| [Brioche](guides/brioche.md) | Soif, endurance et température corporelle | Client et serveur | 0.3.1-alpha.2 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/brioche-v0.3.1-alpha.2-mc1.20.1-fabric/brioche-fabric-1.20.1-0.3.1-alpha.2.jar) |
| [Cannelle](guides/cannelle.md) | Ambiances sonores et effets visuels | Client · serveur facultatif | 0.3.0-alpha.2 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/cannelle-v0.3.0-alpha.2-mc1.20.1-fabric/cannelle-fabric-1.20.1-0.3.0-alpha.2.jar) |
| [Caramel](guides/caramel.md) | Économie : comptes, paiements et caisses | Serveur | 0.2.0-alpha.1 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/caramel-v0.2.0-alpha.1-mc1.20.1-fabric/caramel-fabric-1.20.1-0.2.0-alpha.1.jar) |
| [Gaufre](guides/gaufre.md) | Régions et protection des constructions | Serveur | 0.3.0-alpha.2 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/gaufre-v0.3.0-alpha.2-mc1.20.1-fabric/gaufre-fabric-1.20.1-0.3.0-alpha.2.jar) |
| [Madeleine](guides/madeleine.md) | Chat RP et identité du personnage | Serveur | 0.1.0-alpha.2 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/madeleine-v0.1.0-alpha.2-mc1.20.1-fabric/madeleine-fabric-1.20.1-0.1.0-alpha.2.jar) |
| [Miettes](guides/miettes.md) | Tables de butin et points de fouille | Serveur | 4.1.1-alpha.1 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/miettes-v4.1.1-alpha.1-mc1.20.1-fabric/miettes-fabric-1.20.1-4.1.1-alpha.1.jar) |
| [Mille-feuille](guides/mille-feuille.md) | Organisations, grades et régions partagées | Serveur | 0.1.0-alpha.1 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/mille-feuille-v0.1.0-alpha.1-mc1.20.1-fabric/mille-feuille-fabric-1.20.1-0.1.0-alpha.1.jar) |
| [Sorbet](guides/sorbet.md) | Climats, météo et saisons | Serveur | 0.2.0-alpha.4 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/sorbet-v0.2.0-alpha.4-mc1.20.1-fabric/sorbet-fabric-1.20.1-0.2.0-alpha.4.jar) |
| [Sucette](guides/sucette.md) | Vocal de proximité, avec Simple Voice Chat | Serveur · client facultatif | 0.1.0-alpha.1 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/sucette-v0.1.0-alpha.1-mc1.20.1-fabric/sucette-fabric-1.20.1-0.1.0-alpha.1.jar) |
| [Tisane](guides/tisane.md) | Blessures, soins, coma et maladies | Client et serveur | 0.1.0-alpha.2 | [JAR ↓](https://github.com/LaPatisserieFR/mods/releases/download/tisane-v0.1.0-alpha.2-mc1.20.1-fabric/tisane-fabric-1.20.1-0.1.0-alpha.2.jar) |

[Sucre](guides/sucre.md) est intégré aux douze mods. Les développeurs peuvent consulter les [tutoriels API](api/README.md) et le [guide des add-ons](api/addons.md).

## En développement

Glaçage (interfaces graphiques) ne fait pas partie de cette vague alpha.

## Installation

Pour Minecraft Java **1.20.1 avec Fabric**, suivez ces étapes. Pour toute autre cible, consultez les prérequis de sa publication.

1. Vérifiez dans le tableau si le mod doit être installé sur le serveur, sur le client ou sur les deux.
2. Préparez chaque instance concernée avec Java 17, [Fabric Loader](https://fabricmc.net/use/) 0.19.3 ou plus récent et [Fabric API pour Minecraft 1.20.1](https://modrinth.com/mod/fabric-api/versions?g=1.20.1).
3. Sauvegardez le monde et arrêtez l’instance. Placez le JAR du mod et celui de Fabric API dans le dossier `mods/` sans les décompresser. Retirez les anciennes versions du même mod.
4. Redémarrez avec Fabric. En cas d’erreur, vérifiez les versions indiquées dans `logs/latest.log`.

Les mods qui utilisent Sucre l’intègrent directement. Vous n’avez rien à installer séparément pour cette bibliothèque.

## Versions

Consultez le [tableau de compatibilité](versions/README.md) pour retrouver la documentation et les fichiers associés à chaque version. [Vérifier la signature](versions/signature.md) · [Démarrage contrôlé sous Windows](versions/demarrage.md).

## Licence

Consultez la [licence La Pâtisserie 1.2](LICENCE-MODS.md) avant le téléchargement. Les serveurs monétisés sont interdits, même pour des achats cosmétiques. Les dons sans contrepartie sont limités aux frais réels du serveur. Les vidéos et directs monétisés sont autorisés avec crédit.

Les add-ons indépendants et modpacks gratuits non commerciaux sont autorisés sous conditions. Utilisez le téléchargement officiel sans redistribuer les JAR. La décompilation et la rétro-ingénierie sont interdites sous réserve des exceptions légales, des droits des tiers et des autorisations écrites des titulaires.
