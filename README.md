# AMADOU JANGALMA

Plateforme éducative statique pour aider les élèves du **primaire à la terminale** avec des **vidéos**, des **livres** et des **exercices**.

## Fonctionnalités

- Accueil, présentation des niveaux (Primaire, Collège, Lycée)
- Catalogue de ressources filtrable : recherche texte, niveau, matière, type
- Favoris sauvegardés localement dans le navigateur
- Aperçu détaillé de chaque ressource avec ouverture vers la source
- Mini-quiz interactif « Exercice du jour » avec correction et score
- 18 ressources vérifiées : vidéos YouTube intégrées, cours rédigés (« À retenir », « Le cours ») et exercices interactifs corrigés dans une fenêtre d’aperçu
- Interface responsive (téléphone, tablette, ordinateur)

## Site en ligne

https://gbaguidi617.github.io/amadou-jangalma/

## Lancer le site

Aucune installation nécessaire : ouvrez simplement `index.html` dans un navigateur.

Optionnel, en local avec un serveur statique :

```bash
python -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure et contenu des pages |
| `styles.css` | Design et mise en page responsive |
| `app.js` | Données des ressources, filtres, favoris, modal, quiz |

## Personnaliser les contenus

- **Ressources** : modifier le tableau `RESOURCES` dans `app.js`.
- **Questions du quiz** : modifier le tableau `QUIZ_QUESTIONS` dans `app.js`.

Chaque ressource contient : `id`, `type` (`Vidéo` | `Livre` | `Exercice`), `level` (`Primaire` | `Collège` | `Lycée`), `subject`, `title`, `description`, `duration`, `levelDetail`, `url`.

## Licence

Projet personnel / éducatif.
