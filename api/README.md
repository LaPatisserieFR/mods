# Développer une intégration Java

[Catalogue](../README.md) · [Compatibilité](../versions/README.md)

[Créer et distribuer un add-on indépendant](addons.md)

Ces exemples ciblent Java 17 et Fabric pour Minecraft 1.20.1.

- **Miettes** : ouvert à tous. Téléchargez son JAR depuis le [catalogue](../versions/README.md).
- **Sucre** : réservé à l’équipe de La Pâtisserie pour le moment. Son JAR de développement n’est pas public. Sans lui, le tutoriel Sucre ne compile pas.

| Interface | Accès | Tutoriel | Résultat |
| --- | --- | --- | --- |
| Sucre 0.9.1 | Équipe | [Lire un solde](sucre.md) | Afficher un montant si une monnaie par défaut existe |
| Miettes 4.1.1 | Tous | [Consulter une catégorie](miettes.md) | Distinguer une catégorie disponible d’une erreur |

## Préparer le projet

Dans un projet Fabric Loom, placez le JAR de Miettes dans `libs/` du module de développement, puis ajoutez ces lignes dans son `build.gradle` (Groovy).

```groovy
dependencies {
    modCompileOnly files("libs/miettes-fabric-1.20.1-4.1.1-alpha.1.jar")
}
```

Miettes ne sert ici qu’à compiler. N’utilisez pas `modImplementation` : Loom modifie le JAR, sa signature n’est plus valable et `runServer` s’arrête. Essayez votre mod sur un vrai serveur Fabric, avec le JAR officiel intact.

**Pour l’équipe** : si vous utilisez Sucre, placez aussi son JAR dans `libs/` et ajoutez `compileOnly files("libs/sucre-api-0.9.1.jar")`. Ce contrat Java suffit à la compilation. Pour l’exécution, vérifiez qu’un mod chargé fournit le pont Sucre compatible avec l’API utilisée. Si votre intégration dépend de Sucre 0.9.1, une copie embarquée plus ancienne ne suffit pas.

Déclarez les dépendances obligatoires dans `fabric.mod.json` et testez leur résolution au démarrage.

Copiez la classe choisie dans `src/main/java/` et lancez `./gradlew compileJava` ou `gradlew.bat compileJava` sous Windows. Appelez la méthode depuis une commande serveur de votre mod, une fois le monde chargé. Les exemples n’enregistrent aucune commande eux-mêmes.
