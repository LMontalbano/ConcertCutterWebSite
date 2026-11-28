# ConcertCutter — site officiel

Landing page et guide utilisateur de [ConcertCutter](https://github.com/LMontalbano/ConcertCutter), publiés sur GitHub Pages.

## Pages

- `/` : présentation courte, captures réelles et téléchargement.
- `/guide/` : démarrage, SmartScreen, édition, raccourcis, export et dépannage.
- `404.html` : page d’erreur du site, servie par GitHub Pages pour toute autre adresse.

Le site reste statique. Tailwind CSS est compilé avant le déploiement : aucun runtime Tailwind n’est chargé dans le navigateur.

Les pages restent lisibles sans JavaScript : la table des raccourcis est écrite dans le HTML et les panneaux repliés s’affichent tant que `js` n’est pas posé sur `<html>`.

## Langues

L’anglais est la langue par défaut, y compris sans JavaScript. Avec JavaScript, le site choisit la première langue prise en charge (`fr` ou `en`) dans les préférences du navigateur (variantes régionales comme `fr-CA` et `en-GB` reconnues), et un sélecteur `FR / EN` dans l’en-tête permet de basculer manuellement et de mémoriser son choix. Si aucune préférence n’est prise en charge, le site reste en anglais.

Les trois pages, leurs métadonnées, leurs commandes et la capture de montage suivent ce choix.

Les fichiers HTML sources restent en français. `locales/en.json` contient leur traduction anglaise ; ajouter ou mettre à jour l’entrée correspondante lors d’un changement de texte. La compilation échoue lorsqu’une traduction manque ou devient ambiguë. Elle produit du HTML anglais et embarque les textes français pour `js/language.js`, sans service de traduction externe ni redirection.

## Version affichée

La dernière release stable renvoyée par l’API GitHub est la source de vérité à l’exécution : `js/github-release.js` actualise la version, la taille et le lien de téléchargement. `site.config.json` fournit uniquement les valeurs de secours rendues dans le HTML lorsque GitHub est indisponible ou que JavaScript est désactivé, ainsi que la version des métadonnées structurées statiques.

`npm run build` remplace les jetons `__APP_VERSION__` et `__DOWNLOAD_SIZE__` par ces valeurs de secours et échoue si l’un d’eux subsiste. À chaque release de ConcertCutter, mettre ce fichier à jour :

```json
{
  "appVersion": "4.1.0",
  "downloadSize": "26,9 Mo",
  "basePath": "/ConcertCutterWebSite"
}
```

Ces valeurs ne servent que de secours : quand l’API GitHub répond, la version et la taille réelles de la release les remplacent dans le navigateur.

## Développement

```powershell
npm ci
npm run dev
```

Le serveur local écoute sur `http://127.0.0.1:4173/`.

## Contrôles

```powershell
npm run build
npm run validate
npm test
npm run lighthouse
```

- `validate` contrôle les pages produites, leurs métadonnées et leur HTML.
- `test` vérifie les largeurs 320, 390, 768, 1024 et 1280 px, le clavier, les URL de téléchargement, le contraste de l’anneau de focus, le rendu sans JavaScript, la page 404 et axe.
- `lighthouse` contrôle les objectifs Performance, Accessibilité, Bonnes pratiques et SEO.

## Déploiement GitHub Pages

Le workflow `.github/workflows/pages.yml` compile le site, valide l’artefact `dist/`, exécute la suite Playwright, puis publie avec GitHub Pages. Un test en échec bloque le déploiement et le rapport est joint à l’exécution. Dans **Settings → Pages**, sélectionner **GitHub Actions** comme source.

Pour activer la mesure d’audience sans cookies, créer la variable de dépôt `GOATCOUNTER_CODE`. Sans cette variable, aucun script GoatCounter n’est chargé.

## Contrat de release

Chaque release de ConcertCutter doit publier :

- `ConcertCutter.exe` ;
- `SHA256SUMS.txt` contenant l’empreinte SHA-256 correspondante.

Les boutons du site utilisent l’URL stable :

```text
https://github.com/LMontalbano/ConcertCutter/releases/latest/download/ConcertCutter.exe
```

L’API GitHub améliore facultativement la version et la taille affichées. Si elle est indisponible ou limitée, les boutons et les informations de secours restent utilisables.
