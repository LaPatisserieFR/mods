# Contrôler le démarrage d’un serveur Fabric sous Windows

[Signature](signature.md) · [Lanceur PowerShell](demarrer.ps1) · [Modèle de politique](politique.exemple.txt)

## Deux moments de contrôle

**Avant Java**, le lanceur compare le certificat à son empreinte intégrée, vérifie la signature de la liste SHA-256 et contrôle les fichiers approuvés. Un JAR ajouté, manquant ou différent bloque le lancement. Le script contrôle les JAR à la racine du serveur et dans `mods`, `libraries`, `.fabric` et `versions`, ainsi que `fabric-server-launcher.properties` à la racine si présent. Les liens symboliques et jonctions dans les chemins examinés sont refusés. Les fichiers vérifiés restent ouverts en lecture partagée pendant la session.

**Au démarrage de Fabric**, chaque mod de ce lot vérifie son propre JAR dans le point d’entrée `preLaunch`. Il contrôle les entrées signées et le certificat attendu, y compris pour les archives embarquées. Un échec interrompt le démarrage. Ce contrôle fonctionne aussi sur le client pour les mods qui y sont chargés. Sucre API est une dépendance de compilation et reste hors de `mods/`.

## Préparer le serveur

1. Utilisez une installation de confiance de Java 17 et un serveur Fabric déjà provisionné. Le lanceur attend `fabric-server-launch.jar` à sa racine. Conservez le script et la politique **hors du serveur**, dans un répertoire protégé contre les modifications du compte de jeu. Le script doit lui-même provenir d’une source de confiance.
2. Placez `alpha.cer`, `SHA256SUMS.txt` et `SHA256SUMS.txt.sig` du même lot dans le dossier de vérification. Avec plusieurs mods, prenez ces trois fichiers dans la publication dont `SHA256SUMS.txt` liste les versions exactes de tous vos JAR officiels. Un JAR absent de cette liste bloque le lancement. Vérifiez l’empreinte publique du certificat par un canal indépendant. Ne modifiez pas les fins de ligne du fichier signé.
3. Copiez le modèle dans `politique.txt`. Conservez uniquement les lignes `officiel` des mods installés. Ajoutez une ligne pour chaque autre JAR contrôlé, y compris le lanceur, Minecraft, Fabric API, les bibliothèques et les add-ons. Ajoutez aussi le fichier de propriétés du lanceur s’il existe.
4. Utilisez le format `empreinte  chemin/relatif` avec **deux espaces** et des barres obliques. L’empreinte SHA-256 contient 64 caractères hexadécimaux. Vérifiez chaque fichier tiers auprès de son fournisseur ou sur une installation de référence avant de l’approuver. Ne recopiez pas aveuglément les valeurs d’un serveur suspect.
5. Les packs externes de ressources et de données ne sont pas inclus dans ce contrôle. Un add-on Java doit être approuvé comme toute dépendance exécutable. Après une mise à jour ou une régénération du cache Fabric, validez les nouvelles empreintes avant de redémarrer.

## Tester puis lancer

Dans Windows PowerShell, adaptez les chemins à votre installation. La première commande valide les fichiers sans lancer le serveur.

```powershell
$controle = @{
    Serveur = 'D:\Minecraft\Serveur'
    Distribution = 'D:\Controle\Alpha'
    Politique = 'D:\Controle\politique.txt'
}
& 'D:\Controle\demarrer.ps1' @controle
```

Pour démarrer, utilisez systématiquement cette commande qui refait les contrôles avant Java.

```powershell
& 'D:\Controle\demarrer.ps1' @controle -Lancer -Java 'C:\Program Files\Java\jdk-17\bin\java.exe' -Memoire 8G
```

`-Memoire` fixe la mémoire maximale de Java (`-Xmx`), par exemple `8G` ou `6144M`. Sans ce paramètre, Java se limite en général à un quart de la mémoire de la machine.

Le lanceur refuse les variables `JAVA_TOOL_OPTIONS`, `JDK_JAVA_OPTIONS`, `_JAVA_OPTIONS` et `CLASSPATH`. Il active `-XX:+DisableAttachMechanism`, ce qui limite aussi certains diagnostics Java en cours d’exécution. [Options de la JVM Java 17](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html)

## Limites

Ce dispositif ne garantit pas l’absence d’injection en mémoire. Le [point d’entrée Fabric](https://maven.fabricmc.net/docs/fabric-loader-0.16.10/net/fabricmc/loader/api/entrypoint/PreLaunchEntrypoint.html) intervient après du code de chargement. Un add-on approuvé exécute du code. Protégez le JDK, les répertoires exécutables, les scripts, les bibliothèques natives et le compte administrateur. Le contrôle ne couvre pas une JVM compromise, les ajouts après l’inventaire ni une personne qui contrôle la machine et choisit un autre lanceur.
