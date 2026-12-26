[La Pâtisserie](../README.md) / Bavoir

# Bavoir

Modérez le serveur et consultez l’historique des sanctions.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 1.1.1-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/bavoir-v1.1.1-alpha.1-mc1.20.1-fabric/bavoir-fabric-1.20.1-1.1.1-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/bavoir-v1.1.1-alpha.1-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

**Avant d’installer** : Bavoir remplace les commandes `/ban`, `/kick`, `/pardon`, `/ban-ip` et `/pardon-ip` du jeu. Au premier démarrage, il importe une seule fois les bans de joueurs existants, sans modifier `banned-players.json`.

## Sanctionner un joueur

Le motif est obligatoire, y compris pour lever une sanction. Une durée s’écrit `30m`, `2h`, `7d` ou `2w` (minutes, heures, jours, semaines).

| Commande | Effet | Permission | Niveau opérateur |
| --- | --- | --- | --- |
| `/warn <joueur> <motif>` | Avertir | `bavoir.sanction.warn` | 2 |
| `/mute <joueur> <motif>` | Rendre muet sans limite de durée | `bavoir.sanction.mute` | 2 |
| `/mute <joueur> temporaire <durée> <motif>` | Rendre muet pour une durée | `bavoir.sanction.mute` | 2 |
| `/kick <joueur> <motif>` | Déconnecter | `bavoir.sanction.kick` | 2 |
| `/tempban <joueur> <durée> <motif>` | Bannir pour une durée | `bavoir.sanction.tempban` | 2 |
| `/ban <joueur> <motif>` | Bannir sans limite de durée | `bavoir.sanction.ban` | 3 |
| `/unmute <joueur> <motif>`, `/unban <joueur> <motif>` | Lever la sanction | `bavoir.sanction.revoke` | 3 |
| `/ban-ip <joueur> <motif>` | Bannir l’adresse d’un joueur connecté | `bavoir.sanction.ban_ip` | 4 |
| `/pardon-ip <joueur ou adresse> <motif>` | Lever le ban d’une adresse | `bavoir.sanction.revoke_ip` | 4 |

Le niveau opérateur s’applique sans gestionnaire de permissions. Les bans d’adresse sont coupés par défaut : réglez `moderation_sanctions_ip_ban_enabled = true` dans `config/bavoir/core.toml`, puis redémarrez.

## Consulter les sanctions

- **Joueur** : `/bavoir sanctions` affiche vos sanctions actives. La commande est ouverte à tous.
- **Staff** : `/bavoir sanctions Alex` affiche tout l’historique d’Alex, avec le niveau opérateur 2 ou le droit `bavoir.sanction.history`.
- **Actions du staff** : `/bavoir historique Alex` liste les actions qui visent Alex, et `/bavoir historique Alex auteur` celles qu’Alex a faites. Il faut le niveau opérateur 3 ou le droit `bavoir.audit.view`.

## Intervenir en jeu

Ces commandes demandent le niveau opérateur 2 ou la permission indiquée.

| Commande | Effet | Permission |
| --- | --- | --- |
| `/vanish` | Devenir invisible, ou redevenir visible | `bavoir.staff.vanish` |
| `/bavoir tp <joueur>`, puis `/bavoir retour` | Rejoindre un joueur, puis revenir | `bavoir.staff.teleport` |
| `/bavoir spec` | Entrer ou sortir du mode spectateur | `bavoir.staff.spectate` |
| `/bavoir freeze <joueur>` | Immobiliser un joueur, ou le libérer | `bavoir.staff.freeze` |
| `/bavoir inventaire <joueur>`, `/bavoir enderchest <joueur>` | Voir l’inventaire ou le coffre de l’Ender | `bavoir.inspect.view` |

Modifier un inventaire ouvert demande le niveau opérateur 3 ou `bavoir.inspect.edit`.

## Rendre un inventaire après une mort

1. Tapez `/bavoir morts Alex` : la mort numéro 1 est la plus récente.
2. Vérifiez son contenu avec `/bavoir morts Alex voir 1`.
3. Demandez à Alex de réapparaître, puis tapez `/bavoir morts Alex restaurer 1`. Si Bavoir signale un risque de duplication, contrôlez l’inventaire avant d’ajouter `confirmer`.

`/bavoir morts Alex annuler` annule la dernière restauration. Consulter demande `bavoir.restore.view`, restaurer `bavoir.restore.apply`, ou le niveau opérateur 2. Par défaut, Bavoir garde 3 morts par joueur pendant 7 jours.

## Passer en mode staff

1. Tapez `/bavoir staff` avec le niveau opérateur 2 ou le droit `bavoir.staff.mode`. Votre inventaire et votre expérience sont mis de côté et vous jouez avec un inventaire vide.
2. Tapez de nouveau `/bavoir staff` pour quitter ce mode. Vous retrouvez votre inventaire, votre expérience et votre position d’origine.

Ce que vous ramassez en mode staff est perdu à la sortie. Avec Simple Voice Chat, un membre du staff en vanish n’apparaît pas dans les menus vocaux des joueurs qui n’ont pas le droit de le voir.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
