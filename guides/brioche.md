[La Pâtisserie](../README.md) / Brioche

# Brioche

Ajoutez la soif, l’endurance et la température à la survie.

**Minecraft Java 1.20.1 · Fabric · Client et serveur** · 0.3.1-alpha.2 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/brioche-v0.3.1-alpha.2-mc1.20.1-fabric/brioche-fabric-1.20.1-0.3.1-alpha.2.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/brioche-v0.3.1-alpha.2-mc1.20.1-fabric)

Installez la même version sur le serveur et chez chaque joueur. [Prérequis et installation](../README.md#installation).

## Gérer ses premières jauges

1. Passez en survie pour voir les jauges. Les besoins sont désactivés en créatif et en spectateur.
2. Sprintez puis arrêtez-vous. La barre au-dessus des raccourcis se remplit plus vite à l’arrêt. Buvez pour récupérer les gouttes au-dessus de la faim.
3. En cas de froid, abritez-vous près d’une source de chaleur. Une armure en cuir protège aussi du froid.

L’eau et les potions désaltèrent le plus. Le lait, les soupes et les ragoûts viennent ensuite, puis le miel, la pastèque et les baies.

## Régler la difficulté

1. Ouvrez `config/brioche/brioche.properties` sur le serveur. `preset` vaut `light` par défaut ; mettez `realistic` pour une survie plus dure.
2. Pour changer un réglage précis, **retirez le `#`** au début de sa ligne. Une ligne qui commence par `#` est ignorée et garde la valeur du préréglage.
3. Lancez `/brioche reload`.

Côté joueur, `sounds=false` dans `config/brioche/client.properties` coupe les sons de Brioche.

## Administrer

| Commande | Effet | Permission |
| --- | --- | --- |
| `/brioche <joueur>` | Consulter ses besoins | `brioche.admin.view` |
| `/brioche <joueur> soif <valeur>` | Fixer la soif, de 0 à 20 | `brioche.admin.set` |
| `/brioche <joueur> endurance <valeur>` | Fixer l’endurance, de 0 à 100 | `brioche.admin.set` |
| `/brioche <joueur> temperature <valeur>` | Fixer la température du corps, de 30 à 44 °C | `brioche.admin.set` |
| `/brioche reload` | Recharger les réglages | `brioche.admin.reload` |

Sans gestionnaire de permissions, ces commandes demandent le niveau opérateur 2.

## Utiliser la météo de Sorbet

Installez [Sorbet](sorbet.md) sur le même serveur, sans autre réglage. Sa température de l’air, qui suit la saison et la météo, remplace l’estimation de Brioche. L’abri, l’eau, les sources de chaleur et les vêtements comptent toujours. Sans Sorbet, Brioche estime la température d’après le biome, l’altitude, l’heure et la météo.

L’hiver arctique et la canicule deviennent plus dangereux. Pour adoucir, réglez `temperature.drift_per_minute` et `temperature.insulation_per_piece` dans `config/brioche/brioche.properties`, sans oublier de retirer le `#`, puis lancez `/brioche reload`. Avec Sorbet, réglez l’altitude, la nuit, la pluie, la neige et les dimensions dans `config/sorbet/sorbet.properties` : les réglages équivalents de Brioche sont alors sans effet.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
