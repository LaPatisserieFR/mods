# Distribuer un add-on indépendant

[API Java](README.md) · [Licence des mods](../LICENCE-MODS.md)

1. Créez un projet séparé avec votre propre nom, identifiant Fabric et espace de noms pour les ressources. Précisez la version de Minecraft, du chargeur et du mod cible.
2. Ajoutez les dépendances de développement indiquées dans le [guide Java](README.md). Utilisez l’API documentée de [Miettes](miettes.md). Celle de Sucre n’est pas encore accessible hors de l’équipe. Déclarez le mod requis dans `depends` de votre manifeste. Ne l’intégrez pas à votre archive.
3. Pour les visuels, traductions ou réglages, utilisez vos propres [packs externes](../ressources/README.md). Ne patchez pas les classes du mod et ne copiez pas ses fichiers protégés.
4. Testez votre extension sur une installation propre avec ses dépendances officielles. Inspectez votre archive avec `jar tf mon-addon.jar` pour vérifier que vous distribuez uniquement vos propres fichiers et les dépendances autorisées.
5. Distribuez gratuitement l’extension et ajoutez le crédit sur sa page et dans sa documentation.

Exemple de crédit pour une extension de Miettes :

> Extension indépendante pour Miettes, par La Pâtisserie. Mod requis disponible depuis https://github.com/LaPatisserieFR/mods. Cette extension n’est pas une publication officielle de La Pâtisserie.

Un modpack peut référencer la distribution officielle dans son manifeste. Pour inclure une copie du JAR, demandez une autorisation écrite.
