[La Pâtisserie](../README.md) / Brioche

# Brioche

Ajoutez la soif, l’endurance et la température à la survie.

**Minecraft Java 1.20.1 · Fabric · Client et serveur** · 0.3.0-alpha.1 · [Télécharger le JAR](https://github.com/LaPatisserieFR/mods/releases/download/brioche-v0.3.0-alpha.1-mc1.20.1-fabric/brioche-fabric-1.20.1-0.3.0-alpha.1.jar) · [Notes de version](https://github.com/LaPatisserieFR/mods/releases/tag/brioche-v0.3.0-alpha.1-mc1.20.1-fabric)

Installez la même version sur le serveur et chez chaque joueur. [Prérequis et installation](../README.md#installation).

## Gérer ses premières jauges

1. Passez en survie pour voir les jauges. Les besoins sont désactivés en créatif et en spectateur.
2. Sprintez puis arrêtez-vous. La barre au-dessus des raccourcis se remplit plus vite à l’arrêt. Buvez pour récupérer les gouttes au-dessus de la faim.
3. En cas de froid, abritez-vous près d’une source de chaleur. Pour changer la difficulté, réglez preset dans `config/brioche/brioche.properties` sur light ou realistic puis lancez `/brioche reload` avec le niveau opérateur 2.

## Utiliser la météo de Sorbet

Installez [Sorbet](sorbet.md) sur le même serveur, sans autre réglage. Sa température de l’air, qui suit la saison et la météo, remplace l’estimation de Brioche. L’abri, l’eau, les sources de chaleur et les vêtements comptent toujours. Sans Sorbet, Brioche estime la température d’après le biome, l’altitude, l’heure et la météo.

L’hiver arctique et la canicule deviennent plus dangereux. Pour adoucir, réglez `temperature.drift_per_minute` et `temperature.insulation_per_piece` dans `config/brioche/brioche.properties`, puis lancez `/brioche reload`. Avec Sorbet, réglez l’altitude, la nuit, la pluie, la neige et les dimensions dans `config/sorbet/sorbet.properties` : les réglages équivalents de Brioche sont alors sans effet.

[Retour aux mods](../README.md#mods) · [Versions](../README.md#versions)
