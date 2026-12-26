# Sucre 0.9.1 · Lire un solde

[Préparer le projet](README.md) · [Guide utilisateur](../guides/sucre.md)

**Tutoriel réservé à l’équipe de La Pâtisserie.** Il demande `sucre-api-0.9.1.jar`, qui n’est pas public. Pour un add-on indépendant, utilisez l’[API de Miettes](miettes.md).

Appelez cette méthode sur le thread serveur pendant une session active, par exemple depuis le gestionnaire d’une commande. Passez l’UUID du joueur concerné.

```java
import fr.lapatisserie.sucre.api.Capabilities;
import fr.lapatisserie.sucre.api.economy.Economy;
import java.util.UUID;

public final class Solde {
    public static String afficher(UUID joueur) {
        Economy economie = Capabilities.get(Economy.class);
        if (!economie.isAvailable()) {
            return "Économie indisponible";
        }
        return economie.defaultCurrency()
            .map(devise -> economie.format(devise, economie.balance(joueur, devise)))
            .orElse("Choisissez une monnaie");
    }
}
```

## Vérifier le résultat

1. Sans fournisseur économique, `Solde.afficher(uuid)` renvoie « Économie indisponible ».
2. Avec une monnaie unique, comparez le montant affiché à celui du compte. Le fournisseur formate les unités.
3. Avec plusieurs monnaies, demandez au joueur de choisir puis cherchez la devise avec `economie.currency(id)`.

Les lectures peuvent être lentes. Évitez les appels à chaque tick. Un solde nul peut aussi signaler une erreur de lecture. Consultez le journal avant de tirer une conclusion sur le compte.
