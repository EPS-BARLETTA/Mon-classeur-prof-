# Mon Classeur Prof

Carnet de terrain pour l'EPS : classes, groupes, observations et évaluations, pensé pour l'iPad et utilisable sans réseau.

Application : https://eps-barletta.github.io/Mon-classeur-prof-/

## Données

Tout reste dans le navigateur de l'appareil (`localStorage`). Rien n'est envoyé sur Internet, et aucune donnée d'élève ne doit être ajoutée à ce dépôt public. La sauvegarde JSON, depuis le menu Options, est le seul moyen de retrouver ses données en cas de perte de l'appareil.

Sur iPad, installer l'application sur l'écran d'accueil protège les données de l'effacement automatique de Safari. L'application installée a son propre stockage : il faut sauvegarder dans Safari, puis restaurer dans l'application.

## Structure

- `index.html` : page d'accueil de l'application
- `assets/app.js` : logique et écrans
- `assets/app.css` : apparence
- `assets/referentiel.js` : capacités des fiches ressources Éduscol (collège 2009, lycée 2011)
- `assets/ccf.js` : épreuves CCF de Terminale (barèmes et repères des fiches certificatives du lycée)
- `sw.js` : fonctionnement hors ligne
- `manifest.webmanifest` : installation sur l'écran d'accueil

## Modifier l'application

1. Ne pas changer la clé `mon-classeur-prof-v1` ni le format des données sans prévoir une migration.
2. Après chaque modification, augmenter le numéro de version aux trois endroits : `CACHE` dans `sw.js`, `APP_VERSION` dans `assets/app.js`, et tous les `?v=` dans `index.html`.
3. Pour tester en local : `python3 -m http.server`, puis ouvrir http://localhost:8000.
