# Brioche · Traductions et sons

[Installer le pack](README.md) · [Utiliser Brioche](../guides/brioche.md)

## Renommer un effet

1. Dans [fr_fr.json](../exemples/ressources-1.20.1/assets/brioche/lang/fr_fr.json), modifiez uniquement le texte à droite de `effect.brioche.dehydration`. L’exemple affiche « Soif intense ».
2. Sélectionnez le français de France, rechargez le pack et observez le nom de l’effet lorsqu’il se déclenche. Pour une autre langue, créez le fichier correspondant, par exemple `en_us.json`.
3. Ajoutez uniquement les clés à remplacer. Dans les messages paramétrés, conservez les marqueurs comme `%s` et `%1$s`.

## Remplacer le son de gorge sèche

Préparez un court enregistrement personnel au format Ogg Vorbis. Dans le pack, créez le dossier `assets/brioche/sounds/needs/` et nommez le fichier `dry_throat.ogg`. Un simple changement d’extension ne convertit pas un MP3.

L’événement existant pointe déjà sur ce fichier. Gardez son nom pour réutiliser le sous-titre `subtitles.brioche.needs.dry_throat`. Activez les sous-titres Minecraft et vérifiez que les sons de Brioche sont actifs dans `config/brioche/client.properties`. Rechargez les ressources et écoutez le signal de soif.

Pour rétablir le son par défaut, retirez votre fichier OGG du pack. Les traductions restent actives.
