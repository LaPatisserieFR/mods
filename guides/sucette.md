[La Pâtisserie](../README.md) / Sucette

# Sucette

Parlez aux joueurs proches : chuchotez, parlez ou criez.

**Minecraft Java 1.20.1 · Fabric · Serveur · client facultatif** · 0.1.0-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/sucette-v0.1.0-alpha.1-mc1.20.1-fabric/sucette-fabric-1.20.1-0.1.0-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/sucette-v0.1.0-alpha.1-mc1.20.1-fabric)

Installez aussi [Simple Voice Chat](https://modrinth.com/plugin/simple-voice-chat) 2.6.0 ou plus récent sur le serveur : sans lui, le serveur ne démarre pas. Pour parler, chaque joueur a besoin de Simple Voice Chat, pas de Sucette. [Prérequis et installation](../README.md#installation).

## Choisir son niveau de voix

1. Tapez `/sucette voix` pour voir votre niveau.
2. Changez-le avec `/sucette voix chuchoter`, `/sucette voix parler` ou `/sucette voix crier`. Il reste actif jusqu’au prochain changement ou à la déconnexion.
3. La touche « chuchoter » de Simple Voice Chat l’emporte toujours.

## Ajouter Sucette côté client

Les joueurs qui installent aussi Sucette voient leur niveau de voix à l’écran. Deux touches sont à assigner dans les options du jeu, catégorie « Sucette » :

- **Crier (maintenir)** : crie tant que la touche est tenue. En mode « appuyer pour parler », tenez aussi votre touche de parole.
- **Ouvrir les réglages** : affiche ou masque l’indicateur.

## Régler le serveur

Modifiez `config/sucette/sucette.properties`, puis lancez `/reload`.

| Clé | Défaut | Rôle |
| --- | --- | --- |
| `range.whisper`, `range.talk`, `range.shout` | 3, 16, 48 | Portée de chaque niveau, en blocs |
| `groups.enabled` | `false` | Ouvrir à tous les groupes de Simple Voice Chat |
| `messages.language` | `fr` | Langue des réponses pour les joueurs sans Sucette (`fr` ou `en`) |

Ces portées remplacent celles de Simple Voice Chat. Dans la configuration de ce dernier, gardez `enable_groups=true` et `broadcast_range=-1`. Quand les groupes ne sont pas ouverts à tous, ils sont réservés aux opérateurs de niveau 2 et aux joueurs qui ont la permission `sucette.vocal.groupes`.

## Avec Bavoir

La modération de Bavoir ne s’applique pas encore à la voix. Un joueur muet peut toujours parler au micro. La voix d’un membre du staff en vanish est toujours envoyée aux joueurs à portée : Simple Voice Chat ne la joue normalement pas chez ceux qui ne le voient pas, mais elle reste audible dans un groupe vocal, ou en spectateur si `spectator_interaction=true`.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
