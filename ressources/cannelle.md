# Cannelle · Modifier le halo lunaire

[Installer le pack](README.md) · [Utiliser Cannelle](../guides/cannelle.md)

## Changer la couleur

Ouvrez [halo_lunaire.json](../exemples/ressources-1.20.1/assets/cannelle/cannelle/effects/halo_lunaire.json) dans votre copie du pack. Le chemin contient bien deux fois `cannelle`. Le premier nom identifie le mod, le second son dossier d’effets.

1. Remplacez la couleur dorée `#FFD080` de la liste `colors` par `#96D8FF` pour obtenir un bleu clair.
2. Gardez les valeurs `min` et `max` identiques pour une taille fixe. Changez un seul réglage à la fois.
3. Rechargez le pack et comparez le rendu de nuit lorsque le halo apparaît. Le pack change l’aspect du halo, sa présence dépend du profil d’ambiance.

## Dessiner une autre texture

Ouvrez le JAR de votre version en lecture seule comme une archive ZIP. Repérez `assets/cannelle/textures/cannelle/decorative/halo.png`. Relevez ses dimensions puis créez dans le pack votre propre PNG transparent au même chemin. Utilisez des tons blancs pour laisser apparaître la teinte du profil. Conservez les paramètres du fichier voisin `halo.png.mcmeta` si vous les personnalisez.

Pour comparer avec le dessin d’origine en gardant la nouvelle couleur, retirez seulement votre PNG et rechargez les ressources.
