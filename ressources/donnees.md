# Brioche · Ajouter une source de chaleur

[Choisir un pack](README.md) · [Guide de Brioche](../guides/brioche.md)

Ce pack de données pour Minecraft Java 1.20.1 ajoute la pierre lumineuse aux sources de chaleur faibles de Brioche. La modification s’applique aux joueurs du monde.

1. Sauvegardez le monde de test. Copiez [donnees-1.20.1](../exemples/donnees-1.20.1) dans `<monde>/datapacks/`. Le dossier du pack contient directement `pack.mcmeta` et `data/`.
2. Consultez [weak.json](../exemples/donnees-1.20.1/data/brioche/tags/blocks/heat_sources/weak.json). La valeur `"replace": false` conserve les blocs déjà reconnus. Pour essayer un autre bloc, remplacez `minecraft:glowstone` par son identifiant.
3. Avec les droits opérateur, lancez `/reload`, puis `/datapack list enabled`. Vérifiez que le pack est actif.
4. Placez une pierre lumineuse sous vos pieds. Exécutez `/execute if block ~ ~-1 ~ #brioche:heat_sources/weak run say Chaleur reconnue`. Le message confirme que le bloc appartient au tag.

Retirez le dossier du pack et lancez à nouveau `/reload` pour annuler le changement.
