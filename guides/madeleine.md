[La Pâtisserie](../README.md) / Madeleine

# Madeleine

Parlez à portée de voix et donnez une identité à votre personnage.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 0.1.0-alpha.2 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/madeleine-v0.1.0-alpha.2-mc1.20.1-fabric/madeleine-fabric-1.20.1-0.1.0-alpha.2.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/madeleine-v0.1.0-alpha.2-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

**Avant d’installer** : chaque joueur, même ancien, est bloqué jusqu’à ce qu’il donne un prénom et un nom à son personnage. Pour l’éviter, réglez `restriction.incomplete=free` dans `config/madeleine/identity.properties`.

## Créer son personnage

1. À la connexion, tapez `/fiche prenom Jean`, puis `/fiche nom Martin`.
2. Complétez si vous le voulez : `/fiche age 30`, `/fiche description Un boulanger`. Une fois donnés, le prénom, le nom et l’âge ne se changent plus sans le staff.
3. Relisez votre fiche avec `/fiche`. Regardez un joueur et tapez `/fiche regarder` pour lire la sienne.

## Parler

| Commande | Effet |
| --- | --- |
| message normal | Parler, à 16 blocs |
| `/c`, `/cri` | Chuchoter à 3 blocs, crier à 48 blocs |
| `/me` | Décrire une action, dans le chat et au-dessus de la tête |
| `/na` | Décrire la scène, sans nom d’auteur |
| `/roll 2d6+3` | Lancer des dés |
| `/hrp` | Parler hors RP, à tout le serveur |

## Gérer les fiches

Un nom mal saisi ne peut être corrigé que par le staff. Ces commandes commencent par `/madeleine fiches` et fonctionnent aussi pour un joueur déconnecté.

| Commande | Effet | Permission |
| --- | --- | --- |
| `voir <joueur>` | Lire la fiche | `madeleine.staff.fiches` |
| `modifier <joueur> <champ> <valeur>` | Corriger un champ | `madeleine.staff.fiches` |
| `reinitialiser <joueur> confirmer` | Vider la fiche | `madeleine.staff.fiches` |
| `attente` | Lister les fiches à valider | `madeleine.staff.validation` |
| `accepter <joueur> <numéro>` | Accepter une fiche | `madeleine.staff.validation` |
| `refuser <joueur> <numéro> <motif>` | Refuser une fiche | `madeleine.staff.validation` |

Exemple : `/madeleine fiches modifier Alex nom Martin`. Sans gestionnaire de permissions, ces commandes demandent le niveau opérateur 2. Les trois dernières servent avec `validation.enabled=true`.

## Régler le serveur

Modifiez les fichiers de `config/madeleine/`, puis lancez `/reload`. `chat.enabled=false` rend le chat vanilla ; `identity.enabled=false` coupe l’identité.

Options de `identity.properties`, coupées par défaut :

| Clé | Rôle |
| --- | --- |
| `unknown.enabled=true` | Une personne reste « Inconnu » tant qu’elle n’a pas tapé `/presenter` près de vous |
| `unknown.false_names=true` | Permet `/presenter` avec un faux nom |
| `mask.enabled=true` | « Personne masquée » pour qui porte un objet de `mask.items` sur la tête |
| `head.name=hidden` | Cache les pseudos au-dessus des têtes. Conseillé avec les inconnus |
| `validation.enabled=true` | Le staff accepte ou refuse les fiches avec `/madeleine fiches` |

Les opérateurs de niveau 2 lisent le pseudo et le vrai nom RP en survolant un message. Tous les messages RP sont écrits au journal du serveur avec leur auteur. Le skin et la liste des joueurs montrent toujours qui est le joueur.

Sauvegardez `<monde>/data/madeleine/` avec le monde : ce dossier contient les fiches et les personnes connues.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
