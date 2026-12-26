# Vérifier un JAR alpha

[Versions](README.md) · [Licence](../LICENCE-MODS.md)

Pour contrôler automatiquement les fichiers avant Java sur un serveur Windows, consultez le [guide du lanceur](demarrage.md).

Ces instructions concernent les distributions alpha signées. Utilisez le JDK 21 pour la vérification. La version de Java nécessaire au jeu reste indiquée sur sa fiche.

## Contrôler les empreintes

Téléchargez le JAR, le certificat public `alpha.cer` et les empreintes depuis la publication officielle. Comparez l’empreinte du certificat à celle annoncée par La Pâtisserie sur un canal de confiance avant de l’utiliser. Le certificat alpha est autosigné.

Certains JAR alpha, dont tous ceux publiés jusqu’au 23 décembre 2026, contrôlent aussi les dates du certificat : ils refusent de démarrer si l’horloge de la machine est avant le 21 décembre 2026 ou après le 20 décembre 2031.

Empreinte SHA-256 du certificat public au format DER :

```text
c9975388ef85439c0d39f2ac3c736c66e282decdb53a11d78922b14ab176e565
```

Dans PowerShell, remplacez le nom d’exemple par le fichier reçu. Comparez la deuxième empreinte à la ligne du même nom dans `SHA256SUMS.txt`.

```powershell
$jar = 'gaufre-fabric-1.20.1-0.3.0-alpha.1.jar'
Get-FileHash -Algorithm SHA256 -LiteralPath .\alpha.cer
Get-FileHash -Algorithm SHA256 -LiteralPath $jar
```

## Vérifier le signataire

Après concordance des empreintes, importez le certificat dans un nouveau magasin de vérification dédié. Choisissez un mot de passe local à l’invite. Le magasin système reste inchangé.

```powershell
keytool -importcert -alias patisserie-alpha -file alpha.cer -keystore verification-alpha.p12 -storetype PKCS12
jarsigner -verify -strict -keystore verification-alpha.p12 $jar patisserie-alpha
$LASTEXITCODE
```

La commande de vérification doit indiquer que le JAR est vérifié et renvoyer **0**. En cas d’écart, n’installez pas le fichier. La signature confirme l’origine par rapport au certificat retenu et l’intégrité du contenu signé. Elle ne garantit pas la compatibilité avec votre serveur.
