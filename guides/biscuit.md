[La Pâtisserie](../README.md) / Biscuit

# Biscuit

Ouvrez une boutique et échangez des objets entre joueurs.

**Minecraft Java 1.20.1 · Fabric · Serveur** · 0.1.0-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/biscuit-v0.1.0-alpha.1-mc1.20.1-fabric/biscuit-fabric-1.20.1-0.1.0-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/biscuit-v0.1.0-alpha.1-mc1.20.1-fabric)

Installez le mod sur le serveur uniquement. Les joueurs peuvent se connecter avec un client vanilla. [Prérequis et installation](../README.md#installation).

## Créer sa boutique

1. Posez un bloc solide, par exemple un tonneau. Visez-le à moins de 5 blocs puis tapez `/biscuit boutique creer`.
2. Dans le menu, ouvrez **Stock** et déposez les objets à vendre.
3. Ouvrez **Offres** puis **Nouvelle offre**. Cliquez dans votre inventaire l’objet à vendre, réglez la taille du lot et le prix, puis enregistrez.
4. Demandez à un autre joueur de cliquer sur le bloc et d’acheter un lot.

Retrouvez vos boutiques avec `/biscuit boutique liste`. Pour en supprimer une, visez-la et tapez `/biscuit boutique supprimer` : son stock tombe au sol.

## Fixer un prix

- **En objets** : un ou deux objets différents, au choix du même type ou exactement identiques. Fonctionne sans mod d’économie.
- **En argent** : demande un mod d’économie compatible, comme [Caramel](caramel.md). Sans lui, ces offres apparaissent grisées.
- **Les deux** à la fois.

Une boutique peut aussi acheter des objets aux joueurs, en argent seulement. C’est le propriétaire qui paie.

## Acheter

Clic sur une offre : un lot. Maj + clic : autant de lots que possible. Si votre inventaire est plein, les objets tombent à vos pieds.

## Protéger les boutiques

Seul le propriétaire accède au stock. Les autres joueurs, les explosions, les pistons, le feu et les monstres ne peuvent pas détruire le bloc d’une boutique. Un administrateur en mode édition peut le casser : le stock tombe alors au sol.

Dans une zone protégée, par exemple avec [Gaufre](gaufre.md), il faut avoir le droit de poser des blocs pour y créer une boutique.

## Administrer

| Commande | Effet | Permission |
| --- | --- | --- |
| `/biscuit admin edition` | Active le mode édition : cliquez un bloc ou une entité pour y poser une boutique admin au stock infini, ou pour modifier les offres d’une boutique | `biscuit.admin.edition` |
| `/biscuit admin liste [joueur]` | Liste les boutiques | `biscuit.admin.liste` |
| `/biscuit admin supprimer [id]` | Supprime la boutique visée ou celle de cet identifiant | `biscuit.admin.supprimer` |
| `/biscuit admin verifications` | Liste les paiements incertains | `biscuit.admin.verifier` |
| `/biscuit admin verifier <n> livrer` ou `annuler` | Tranche un paiement incertain. Contrôlez d’abord les soldes | `biscuit.admin.verifier` |

Sans gestionnaire de permissions, ces commandes demandent le niveau opérateur 2. Pour les joueurs, `biscuit.boutique.creer` et `biscuit.boutique.utiliser` sont accordées à tous. `biscuit.boutique.illimite` permet de dépasser la limite de boutiques.

Chaque échange est inscrit dans `logs/biscuit/`.

## Configurer

Modifiez `config/biscuit/biscuit.properties`, créé au premier démarrage, puis tapez `/reload`.

| Réglage | Défaut | Valeurs |
| --- | --- | --- |
| `shops.max_per_player` | 3 | 0 à 1000 |
| `shops.stock_slots` | 27 | 9 à 54, par multiple de 9 |
| `economy.default_currency` | vide | Identifiant de monnaie. Vide : la seule monnaie de l’économie |

## Limites connues de l’alpha

- Les prix en argent ont été essayés avec Caramel 0.2.0-alpha.1 et des clients automatisés ; l’essai avec de vrais joueurs reste à faire.
- Si le serveur s’arrête brutalement juste après la suppression d’une boutique, le stock tombé au sol peut être perdu.
- Une boutique admin posée sur une porte peut disparaître si un zombie défonce la porte en difficulté difficile.
- Le jeu solo n’a pas été essayé.

## Langue

Les menus et les messages suivent la langue du jeu de chaque joueur, en français ou en anglais. Les autres langues reçoivent l’anglais.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
