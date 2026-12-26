[La Pâtisserie](../README.md) / Tisane

# Tisane

Soignez fractures, plaies et brûlures, seul ou à plusieurs.

**Minecraft Java 1.20.1 · Fabric · Client et serveur** · 0.1.0-alpha.2 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/tisane-v0.1.0-alpha.2-mc1.20.1-fabric/tisane-fabric-1.20.1-0.1.0-alpha.2.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/tisane-v0.1.0-alpha.2-mc1.20.1-fabric)

Installez la même version sur le serveur et chez chaque joueur : un client sans Tisane, ou dans une version incompatible, est refusé. [Prérequis et installation](../README.md#installation).

## Soigner une première blessure

1. Passez en survie. Une chute, un coup ou le feu peut causer une blessure mineure, intermédiaire ou majeure. Une plaie peut aussi saigner.
2. Appuyez sur **J** : le chat indique vos blessures et le prochain soin de chacune. Vous seul voyez ce résultat.
3. Prenez l’objet demandé et maintenez le clic droit jusqu’à la fin de l’anneau. Relâcher ou subir des dégâts interrompt le geste.

Pour un autre joueur, accroupissez-vous main vide et faites un clic droit sur lui pour l’examiner. Tenez ensuite l’objet et maintenez le clic droit sur lui.

| Objet | Usage | Fabrication, sans forme |
| --- | --- | --- |
| Bandage | Plaie, saignement, fin de certains soins | Laine et ficelle |
| Attelle | Fracture | Deux bâtons et ficelle |
| Baume | Brûlure, fin du soin complet d’une infection | Rayon de miel et pissenlit |
| Désinfectant | Infection, début de certains soins | Fiole, blé et sucre |
| Nécessaire de suture | Plaie majeure, en soins complets | Deux ficelles et pépite de fer |
| Tisane | Masque la douleur, soigne la grippe, aide en cas de manque | Fiole, pissenlit, marguerite et sucre |
| Antidote | Empoisonnement | Fiole, œil d’araignée et charbon de bois |

Le charbon de bois soigne aussi une intoxication alimentaire.

## Choisir la difficulté

Réglez `preset` dans `config/tisane/tisane.properties`, puis lancez `/tisane reload` avec le niveau opérateur 2.

| | `light` (défaut) | `realistic` |
| --- | --- | --- |
| Soins | Une seule étape | Étapes complètes, dans l’ordre |
| Saignement | Ne tue pas | Peut tuer |
| Coma, maladies et addiction | Coupés | Actifs |

Chaque module se règle aussi à part, avec `true` ou `false`. Retirez le `#` au début de sa ligne, sinon elle est ignorée : `module.coma`, `module.illnesses` et `module.addiction`. Avec `module.medics=true`, les derniers soins des blessures majeures sont réservés à la permission `tisane.soin.medecin`, accordée par défaut aux opérateurs de niveau 2.

## Survivre au coma

Quand le module est actif, un joueur qui devrait mourir tombe inconscient, sauf s’il tient un totem. Son écran devient noir et il meurt au bout de 10 minutes sans secours.

- **Réveiller un joueur** : debout, les deux mains vides, maintenez le clic droit sur lui pendant 30 secondes.
- **Abandonner** : après une minute, ouvrez le chat et tapez `/tisane abandonner`. Vous mourez sur place.

## Éviter les maladies et le manque

- **Maladies** : évitez les aliments crus ou toxiques, les morsures venimeuses et les plaies laissées sans soin. Le froid humide donne la grippe, qui est contagieuse. Une infection non soignée ne guérit pas à son dernier stade.
- **Substances** : elles se prennent en maintenant le clic droit. Leur effet raccourcit avec l’habitude, et l’arrêt cause un manque.

| Substance | Effet | Fabrication, sans forme |
| --- | --- | --- |
| Antidouleur fort | Masque la douleur | Fiole, coquelicot et sucre |
| Eau-de-vie | Masque la douleur, coups plus forts, marche plus lente | Fiole, pomme et sucre |
| Tabac roulé | Minage un peu plus rapide | Papier et fougère |

Avec le préréglage `realistic`, trop de prises d’affilée d’antidouleur fort ou d’eau-de-vie causent une surdose, qui peut tuer. Avec `light`, il n’y a pas de surdose.

## Commandes d’administration

Elles demandent le niveau opérateur 2, ou la permission indiquée.

| Commande | Effet | Permission |
| --- | --- | --- |
| `/tisane <joueur>` | Consulter son état médical | `tisane.admin.view` |
| `/tisane <joueur> soigner` | Tout soigner et réveiller | `tisane.admin.set` |
| `/tisane <joueur> blesser <type> <gravité>` | Ajouter une blessure | `tisane.admin.set` |
| `/tisane <joueur> contaminer <type> [stade]` | Donner une maladie | `tisane.admin.set` |
| `/tisane <joueur> dependance <substance> <aucune\|legere\|forte>` | Régler une dépendance | `tisane.admin.set` |
| `/tisane reload` | Recharger les réglages | `tisane.admin.reload` |

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
