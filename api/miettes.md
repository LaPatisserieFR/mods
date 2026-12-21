# Miettes 4.0.0 · Consulter une catégorie

[Préparer le projet](README.md) · [Créer le butin de test](../guides/miettes.md)

Sur le serveur de test, créez la catégorie `exemple:verger` du guide utilisateur. Appelez ensuite `Consultation.verger()` sur le thread serveur. La lecture ne distribue aucun objet.

```java
import fr.lapatisserie.miettes.api.MiettesApi;
import fr.lapatisserie.miettes.api.MiettesApiResult;
import fr.lapatisserie.miettes.api.model.CategoryView;
import fr.lapatisserie.miettes.domain.source.NamespacedId;

public final class Consultation {
    public static String verger() {
        var id = NamespacedId.of("exemple:verger");
        var resultat = MiettesApi.getCategory(id);
        if (resultat instanceof MiettesApiResult.Success<CategoryView> succes) {
            return succes.value().id().toString();
        }
        var echec = (MiettesApiResult.Failure<CategoryView>) resultat;
        return echec.reason() + " — " + echec.targetIdentity();
    }
}
```

## Vérifier le résultat

Comparez l’identifiant obtenu à `/miettes category show exemple:verger`. Essayez ensuite un identifiant valide mais absent. Vous devez obtenir `CATEGORY_UNKNOWN`.

| Résultat | Action |
| --- | --- |
| `WRONG_THREAD` | Déplacer l’appel sur le thread serveur |
| `RUNTIME_NOT_READY` | Attendre la fin du démarrage |
| `RUNTIME_STOPPING` ou `RUNTIME_STOPPED` | Arrêter les consultations |

La vue obtenue représente les données au moment de l’appel. Après un rechargement, relisez la catégorie pour obtenir les changements.
