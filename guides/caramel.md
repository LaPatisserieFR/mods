[La Pâtisserie](../README.md) / Caramel

# Caramel

Donnez une monnaie à votre serveur : comptes, paiements entre joueurs et caisses.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 0.2.0-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/caramel-v0.2.0-alpha.1-mc1.20.1-fabric/caramel-fabric-1.20.1-0.2.0-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/caramel-v0.2.0-alpha.1-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

## Consulter et payer

Chaque joueur reçoit un compte dans chaque monnaie à sa première connexion.

| Commande | Effet | Permission |
| --- | --- | --- |
| `/caramel solde` | Affiche vos soldes | `caramel.compte.solde` |
| `/caramel payer <joueur> <montant> [monnaie]` | Paie un joueur, connecté ou non | `caramel.compte.payer` |

Ces commandes sont ouvertes à tous. Un joueur absent apprend à sa prochaine connexion qui l’a payé. Sans monnaie précisée, le paiement utilise la monnaie principale. Exemples de montants : `20`, `1 200`, `12,50 jetons`.

Un joueur doit s’être connecté au moins une fois depuis l’installation de Caramel pour recevoir de l’argent.

## Utiliser l’argent dans les autres mods

Caramel suit le standard Common Economy. Avec [Biscuit](biscuit.md), les boutiques peuvent acheter et vendre en argent sans réglage supplémentaire.

## Administrer les joueurs

| Commande | Effet | Permission |
| --- | --- | --- |
| `/caramel admin solde <joueur>` | Affiche les soldes d’un joueur | `caramel.admin.consulter` |
| `/caramel admin journal <joueur> [page]` | Affiche l’historique de ses opérations | `caramel.admin.consulter` |
| `/caramel admin classement [<monnaie> [page]]` | Classe les joueurs par solde | `caramel.admin.consulter` |
| `/caramel admin donner <joueur> <montant> [monnaie]` | Ajoute de l’argent | `caramel.admin.modifier` |
| `/caramel admin retirer <joueur> <montant> [monnaie]` | Retire de l’argent | `caramel.admin.modifier` |
| `/caramel admin definir <joueur> <montant> [monnaie]` | Fixe le solde | `caramel.admin.modifier` |

Sans gestionnaire de permissions, les commandes d’administration demandent le niveau opérateur 2.

## Gérer les caisses

Une caisse est un compte sans joueur, par exemple un trésor public. Elle commence à 0.

1. Créez-la : `/caramel admin caisse creer tresor Trésor public`.
2. Ajoutez de l’argent : `/caramel admin caisse donner tresor 100`.
3. Payez un joueur : `/caramel admin caisse payer tresor joueur Bob 30`. Pour une autre caisse, remplacez `joueur Bob` par `caisse` et son nom.

Les commandes `solde`, `journal`, `classement`, `retirer`, `definir` et `renommer` existent aussi après `/caramel admin caisse`. Les caisses créées par un autre mod s’écrivent `<mod>:<nom>` : vous pouvez les consulter et les corriger, mais pas les renommer.

## Configurer

Modifiez `config/caramel/caramel.properties`, créé au premier démarrage, puis tapez `/reload`. Ce fichier commenté règle les monnaies (nom, symbole, 0 à 4 décimales, solde de départ), la monnaie principale et les paiements entre joueurs.

- Le nombre de décimales d’une monnaie déjà utilisée ne change plus.
- Une monnaie retirée disparaît du jeu, mais ses soldes sont gardés. Ils reviennent si vous la remettez.

## Sauvegarder

Les comptes sont dans `<monde>/data/caramel/` : une sauvegarde du monde les contient. Chaque opération est écrite sur le disque avant d’être confirmée.

Si le disque refuse d’écrire, l’argent est bloqué et les administrateurs sont prévenus. Les opérations reprennent dès que l’écriture fonctionne.

## Limites connues de l’alpha

- Les essais en jeu ont été faits avec des clients automatisés ; l’essai avec de vrais joueurs reste à faire.
- Un achat entre joueurs fait par un autre mod est un débit puis un crédit. Si le serveur s’arrête brutalement entre les deux, seul le débit reste, visible au journal.
- Le jeu solo n’a pas été essayé avec ce JAR.

## Langue

Les messages suivent la langue du jeu de chaque joueur, en français ou en anglais.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
