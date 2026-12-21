# Personnaliser les ressources

[Catalogue](../README.md) · [Versions](../versions/README.md)

Les exemples ciblent **Minecraft Java 1.20.1**. Le [format de pack 15](https://www.minecraft.net/en-us/article/trails-tales-update-out-today-java) s’applique à cette cible. Pour une autre version du jeu, vérifiez le format des ressources et celui des données séparément, ainsi que les chemins reconnus par le mod.

| Je veux… | Guide | Emplacement |
| --- | --- | --- |
| Changer la couleur ou la texture du halo | [Cannelle](cannelle.md) | Client, `resourcepacks/` |
| Traduire un effet ou remplacer un son | [Brioche](brioche.md) | Client, `resourcepacks/` |
| Ajouter une source de chaleur | [Données de Brioche](donnees.md) | Monde du serveur, `datapacks/` |

## Installer le pack de ressources d’exemple

1. Sur GitHub, utilisez **Code → Download ZIP** sur le dépôt de documentation. Décompressez l’archive. Le dossier [exemples/ressources-1.20.1](../exemples/ressources-1.20.1) contient un halo doré pour Cannelle et deux traductions pour Brioche.
2. Dans les options de Minecraft, ouvrez le dossier des packs de ressources. Copiez-y uniquement le dossier `ressources-1.20.1`. À son premier niveau, vous devez voir `pack.mcmeta` et `assets/`.
3. Activez le pack et placez-le au-dessus des packs qui modifient les mêmes fichiers. Les effets exigent la version correspondante du mod. Vous pouvez retirer le sous-dossier du mod que vous n’utilisez pas.
4. Après modification, appuyez sur **F3 + T** pour recharger les ressources. Si un effet reste inchangé, redémarrez le client et consultez `logs/latest.log`.

## Dépannage

- **Pack invisible** — Vérifiez que le dossier ne contient pas un second dossier du même nom et que Windows n’a pas ajouté `.txt` à `pack.mcmeta`.
- **Ressource ignorée** — Respectez les minuscules et le chemin complet. Enregistrez le JSON en UTF-8, sans commentaire ni virgule finale.
- **Retour aux réglages d’origine** — Désactivez le pack et rechargez les ressources. Le JAR du mod reste intact.
