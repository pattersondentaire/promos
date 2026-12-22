# Patterson Dentaire Québec — site statique

Ouvrez `index.html` dans un navigateur pour consulter le site. Les pages HTML et `style.css` doivent rester dans le même dossier.

## Publication sur GitHub Pages

1. Créez un dépôt GitHub.
2. Téléversez le contenu de ce dossier à la racine du dépôt.
3. Ouvrez **Settings → Pages**.
4. Sous **Build and deployment**, choisissez **Deploy from a branch**.
5. Sélectionnez la branche `main` et le dossier `/ (root)`, puis enregistrez.
6. Consultez l’adresse affichée par GitHub une fois la publication terminée.

## Remplacer le PDF de test

Remplacez `assets/manuel-test.pdf` par votre document en conservant ce nom.

## Images et contenu

Les images sont chargées depuis Unsplash et nécessitent une connexion Internet. Vérifiez leur pertinence et les conditions d’utilisation avant publication. Les catégories et promotions sont illustratives. Validez les informations commerciales et les droits d’utilisation de la marque avant de publier.

## Consulter ou remplacer le classeur Excel

La page `excel.html` charge directement `assets/excel.xlsx` dans le navigateur avec SheetJS. Les données ne sont pas inscrites dans le HTML. Les onglets, le tri et les filtres sont créés au chargement.

Pour actualiser le contenu :

1. Remplacez `assets/excel.xlsx` par le nouveau fichier en conservant ce nom.
2. Téléversez ce fichier dans le dépôt GitHub et validez la modification.
3. Une fois GitHub Pages actualisé, rechargez la page « Classeur Excel ».

Aucune génération de HTML n’est nécessaire. La première ligne de chaque feuille sert d’en-tête. Les valeurs affichées proviennent du classeur enregistré. Les formules ne sont pas recalculées dans le navigateur. Les graphiques et la mise en forme complète d’Excel ne sont pas reproduits.

Pour tester localement, ouvrez un terminal à la racine du site et lancez `python3 -m http.server 8000`, puis consultez `http://localhost:8000/excel.html`. Le chargement du classeur nécessite un serveur HTTP ou GitHub Pages.

## Trier et filtrer

Cliquez sur un titre de colonne pour trier. Cliquez de nouveau pour inverser l’ordre. « Ordre initial » rétablit l’ordre du classeur.

Saisissez du texte sous un titre pour filtrer les lignes. Plusieurs filtres se combinent et ignorent les accents et les majuscules. « Effacer les filtres » rétablit toutes les lignes en conservant le tri.

## Confidentialité

Sur un site public, le classeur est accessible aux visiteurs, y compris les feuilles qui ne sont pas affichées. Vérifiez les données avant publication.

## Bibliothèque

SheetJS Community Edition 0.20.3 est fourni dans `vendor/` avec sa licence. Aucun service Google ou Microsoft n’est nécessaire.
