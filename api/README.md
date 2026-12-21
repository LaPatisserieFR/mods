# Développer une intégration Java

[Catalogue](../README.md) · [Compatibilité](../versions/README.md)

[Créer et distribuer un add-on indépendant](addons.md)

Ces exemples ciblent Java 17 et Fabric pour Minecraft 1.20.1. Ils supposent que vous disposez déjà des dépendances de développement. Le JAR de Miettes est accessible depuis le [catalogue](../versions/README.md). L’artefact de développement Sucre API reste privé.

| Interface | Tutoriel | Résultat |
| --- | --- | --- |
| Sucre 0.9.0 | [Lire un solde](sucre.md) | Afficher un montant si une monnaie par défaut existe |
| Miettes 4.0.0 | [Consulter une catégorie](miettes.md) | Distinguer une catégorie disponible d’une erreur |

## Préparer le projet

Dans un projet Fabric Loom, placez les dépendances locales autorisées dans `libs/` du module de développement. Pour tester les deux exemples, ajoutez ces lignes dans son `build.gradle` (Groovy). Conservez uniquement les dépendances utilisées.

```groovy
dependencies {
    compileOnly files("libs/sucre-api-0.9.0.jar")
    modImplementation files("libs/miettes-fabric-1.20.1-4.0.0-alpha.1.jar")
}
```

Le contrat Java de Sucre suffit à la compilation. Pour l’exécution, vérifiez qu’un mod chargé fournit le pont Sucre compatible avec l’API utilisée. Si votre intégration dépend de Sucre 0.9.0, une copie embarquée plus ancienne ne suffit pas. Déclarez les dépendances obligatoires dans `fabric.mod.json` et testez leur résolution au démarrage.

Copiez la classe choisie dans `src/main/java/` et lancez `./gradlew compileJava` ou `gradlew.bat compileJava` sous Windows. Appelez la méthode depuis une commande serveur de votre mod, une fois le monde chargé. Les exemples n’enregistrent aucune commande eux-mêmes.
