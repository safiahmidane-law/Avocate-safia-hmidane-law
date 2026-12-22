# Maître Safia Hmidane — Site Institutionnel (Barreau de Casablanca)

Site web statique multilingue (**Français**, **Arabe RTL**, **Anglais**) conçu pour le cabinet de **Maître Safia Hmidane**, Avocate au Barreau de Casablanca.

## Structure du projet

```text
Safia-Hmidane-Legal-Website/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── editorial-crest.svg
│   │   ├── logo-monogram.svg
│   │   └── portrait-reserved.svg
│   └── js/
│       ├── main.js
│       └── translations.js
└── pages/
    ├── cabinet.html
    ├── contact.html
    ├── expertises.html
    ├── mentions-legales.html
    └── publications.html
```

## Remplacement du portrait officiel

Le cadre portrait (`assets/images/portrait-reserved.svg`) est prévu au format `5:6`. Pour insérer votre photographie officielle :
1. Placez votre fichier image dans `assets/images/` (ex. `portrait-safia-hmidane.jpg`).
2. Mettez à jour l'attribut `src` de l'image dans `index.html` et `pages/cabinet.html`.

## Déploiement sur GitHub Pages

1. Créez un dépôt public ou privé sur GitHub (par exemple `safia-hmidane-avocate`).
2. Importez l'ensemble des fichiers contenus dans `Safia-Hmidane-Legal-Website/` à la racine du dépôt (`index.html` doit être à la racine).
3. Ouvrez **Settings → Pages** dans le dépôt GitHub.
4. Sous **Build and deployment → Source**, sélectionnez **Deploy from a branch**, choisissez la branche `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
5. Votre site sera publié à l'adresse `https://<votre-identifiant>.github.io/<nom-du-depot>/`.
