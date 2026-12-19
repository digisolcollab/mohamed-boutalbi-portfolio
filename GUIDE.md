# Guide de modification et de déploiement

## Structure
```
portfolio/
├── index.html      ← page (ne pas modifier)
├── content.js      ← ★ LE SEUL FICHIER À ÉDITER
├── css/style.css   ← apparence (couleurs en haut du fichier)
├── js/main.js      ← génération du site (ne pas modifier)
└── assets/         ← vos images / CV (à créer si besoin)
```
Pour voir le site en local : double-cliquez sur `index.html`. Aucune installation.

## Modifier le contenu (dans `content.js`, avec le Bloc-notes ou VS Code)
Règle d'or : ne touchez qu'au texte **entre guillemets** ; gardez les guillemets, les virgules et les accolades.

- **Emplacements à compléter** : tout texte entre crochets `[...]` apparaît en orange sur le site. Remplacez-le (sans crochets) par votre information réelle. Rien n'est inventé : nom, e-mail, téléphone, ville, parcours, résultats sont à compléter.
- **Nom et coordonnées** : sections `person` et `contact`. Mettre `""` masque un champ. Liens (LinkedIn, GitHub…) : renseignez `url`, sinon le lien est masqué. CV : `cv: "assets/cv.pdf"`.
- **Photo** : placez-la dans `assets/` puis `photo: "assets/photo.jpg"`.
- **Parcours** : bloc `experience`. Copiez un bloc `{ ... }` pour en ajouter, `enabled: false` pour en masquer.
- **Sections** : `settings.sections` → `true` (visible) / `false` (masquée).
- **Couleur d'accent** : `settings.accent` (ex. `"#4cc9f0"`).
- **Compétences, textes d'accueil, approche** : dans `text.fr` et `text.en`. Modifiez la même ligne dans les deux langues.
- **Langues** : `languages: ["fr"]` pour un site uniquement français.

## Projets
- **Ajouter** : copiez un bloc complet `{ id: ..., ... }` dans `projects`, changez `id` (unique), puis les textes `fr` et `en`.
- **Supprimer / masquer** : effacez le bloc ou mettez `enabled: false`.
- **Visuel** : `visual` = `"dashboard"`, `"gmao"`, `"vision"` ou `"pareto"` (illustrations fictives). Pour votre propre image : `image: "assets/mon-schema.png"`.
- **Étapes du schéma** : `flow` (3 à 5 éléments conseillés).
- ⚠️ **Confidentialité** : n'écrivez jamais de nom de client, de marque ou d'application, ni d'image montrant de vraies données.
- Les résultats chiffrés ne doivent contenir que des mesures réelles ; sinon laissez le champ `note` entre crochets ou videz-le (`""`).

## Déploiement (site statique, gratuit)
Il suffit de publier le dossier `portfolio/` tel quel :
- **Netlify** : glissez-déposez le dossier sur app.netlify.com/drop.
- **GitHub Pages** : déposez les fichiers dans un dépôt, puis Settings → Pages → branche `main`.
- **Cloudflare Pages** ou **tout hébergeur classique** : envoyez le contenu du dossier (FTP).
Après chaque modification de `content.js`, republiez simplement le dossier.

## Dépannage
Page blanche après une modification ? Il manque probablement un guillemet ou une virgule dans `content.js` : annulez la dernière modification et réessayez. Une apostrophe dans un texte est autorisée ; un guillemet doit s'écrire `\"`.

## Héberger sur un téléphone (Termux, ex. Galaxy S7)
1. Copiez le dossier `portfolio` dans Termux (ex. `~/portfolio`). Une fois : `termux-setup-storage`, puis `cp -r ~/storage/downloads/portfolio ~/`.
2. Installez Python (une seule fois) : `pkg install python`  (ou `pkg install nodejs` si Node est déjà votre outil).
3. Lancez : `cd ~/portfolio && bash serve.sh`
4. Le script affiche l'adresse, par exemple `http://192.168.1.25:8080` : ouvrez-la depuis n'importe quel appareil connecté au **même Wi-Fi**.
5. Arrêt : `Ctrl + C`.

Conseils : désactivez l'optimisation de batterie pour Termux, branchez le téléphone, et installez l'app Termux:API pour garder le téléphone éveillé (`termux-wake-lock` est appelé automatiquement). Ce mode convient au prototypage et à la démonstration sur réseau privé, pas à un site public : pour cela, utilisez Netlify ou GitHub Pages.
