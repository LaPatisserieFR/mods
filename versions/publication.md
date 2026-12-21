# Publier une distribution

[Retour aux versions](README.md)

Une ligne du catalogue et une Release GitHub identifient une combinaison unique de **mod, version du mod, jeu et chargeur**. Les mises à jour d’une branche du jeu ne remplacent jamais les fichiers des autres branches.

## Exemple fictif

Ces versions illustrent la convention. Elles ne constituent aucune annonce de compatibilité.

| Mod | Minecraft | Chargeur | Version du mod | Tag GitHub |
| --- | --- | --- | --- | --- |
| exemple | 1.20.1 | Fabric | 1.3.0 | `exemple-v1.3.0-mc1.20.1-fabric` |
| exemple | 1.20.1 | Fabric | 1.2.0 | `exemple-v1.2.0-mc1.20.1-fabric` |
| exemple | 1.21.1 | Fabric | 1.2.0 | `exemple-v1.2.0-mc1.21.1-fabric` |

Le fichier de la première ligne se nomme `exemple-fabric-1.20.1-1.3.0.jar`.

## Procédure

Pour une alpha, utiliser le numéro complet (par exemple `1.3.0-alpha.1`) dans le manifeste, le fichier et le tag. Cocher **Pre-release**. Vérifier [la licence](../LICENCE-MODS.md), les crédits tiers, [la signature](signature.md) et l’empreinte du JAR final. Joindre son empreinte et le certificat public. Les clés privées, fichiers de correspondance ProGuard et archives de travail restent hors du dépôt.

1. Vérifier la concordance entre le JAR, son manifeste, le nom du fichier et le tag. Tester la combinaison sur une instance propre et en mise à jour. Pour corriger un fichier déjà distribué, incrémenter la version du mod.
2. Préparer les guides utilisateur, API et ressources applicables. Quand deux cibles diffèrent, indiquer leurs différences dans des sections ou fichiers distincts. Préciser les formats de packs et les éventuelles ruptures d’API.
3. Créer une Release dans ce dépôt public, avec un tag sur le commit qui contient les guides validés. Indiquer Java, chargeur, dépendances, installation client ou serveur, changements, migration et retour arrière. Joindre le JAR, le certificat public, `SHA256SUMS.txt` et `SHA256SUMS.txt.sig` du même lot. Préserver les octets du manifeste signé, y compris les fins de ligne. Pour plusieurs mods sur un serveur, le manifeste doit couvrir tous les JAR officiels sélectionnés.
4. Ajouter une ligne dans [le tableau](README.md#versions-alpha) sans retirer les précédentes. Utiliser les liens ci-dessous en remplaçant les paramètres. Les guides pointent sur le tag pour conserver la documentation de chaque version.
5. Contrôler les liens et le téléchargement sans connexion. À la première publication, retirer les mentions globales d’absence de JAR et préciser les versions effectivement accessibles.

```text
https://github.com/LaPatisserieFR/mods/blob/<tag>/guides/<mod>.md
https://github.com/LaPatisserieFR/mods/tree/<tag>/api
https://github.com/LaPatisserieFR/mods/tree/<tag>/ressources
https://github.com/LaPatisserieFR/mods/releases/tag/<tag>
```
