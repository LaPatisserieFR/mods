# La Pâtisserie

[Catalogue et guides](https://lapatisseriefr.github.io/) · Minecraft Java, Fabric 1.20.1

Le site statique se teste en ouvrant index.html. Les fiches sont dans catalogue.js. Les fichiers de distribution restent dans GitHub Releases.

## Ajouter une version

1. Vérifier le JAR de distribution sur une instance de test. Contrôler le nom, la version dans fabric.mod.json, les dépendances et la compatibilité client ou serveur. Exclure les sources, les modules internes et les builds de développement.
2. Dans ce dépôt, créer une release avec le tag `identifiant-vX.Y.Z`, par exemple `gaufre-v1.2.3`. Joindre uniquement le JAR validé et publier la release.
3. Dans versions.js, ajouter une entrée en tête de la liste du mod. Exemple fictif pour un catalogue vide :

```js
const versions = {
  gaufre: [
    {version: '1.2.3', minecraft: '1.20.1', file: 'gaufre-fabric-1.20.1-1.2.3.jar'}
  ]
}
```

4. Vérifier que le nom de fichier correspond exactement à la pièce jointe. Mettre à jour le guide et le côté d’installation si nécessaire. Envoyer la modification sur main et vérifier le téléchargement depuis la fiche en navigation privée.

Ne jamais déposer les projets de développement dans ce dépôt public.
