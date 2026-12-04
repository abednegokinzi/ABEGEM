# Site Officiel ABEGEM — MAKE IT POSSIBLE

Site web officiel d’**ABEGEM**, créée le **9 octobre 2026** par **Abed-Négo Kinzi** et **Gemima Tenda**, dédié à la digitalisation de l’Afrique à travers trois pôles de services actifs : **ABEGEM DIGITAL**, **ABEGEM ARTS** et **ABEGEM BOOSTAGE**.

---

## 1. Structure du projet

```text
abegem-official/
├── index.html                    # Balises SEO, OpenGraph, polices et JSON-LD
├── metadata.json                 # Métadonnées de l'application
├── netlify.toml                  # Configuration officielle pour déploiement Netlify
├── package.json                  # Dépendances et scripts de construction
├── vite.config.ts                # Configuration Vite + copie des images dans dist/
└── src/
    ├── App.tsx                   # Assemblage des 5 rubriques principales du site
    ├── index.css                 # Palette (bleu nuit, noir profond, blanc, or) et styles
    ├── assets/images/            # Visuels générés pour chaque secteur
    ├── config/
    │   └── siteConfig.ts         # Numéro WhatsApp, date de création, Gmail et réseaux
    ├── data/
    │   └── abegemData.ts         # Secteurs (Digital, Arts, Boostage), formats A5-A1 et atouts
    └── components/
        ├── Navbar.tsx            # Menu responsive + menu mobile hamburger
        ├── HeroSection.tsx       # Accueil, slogan et accès rapide aux 3 pôles
        ├── AboutSection.tsx      # Histoire (9 octobre 2026), fondateurs et vision
        ├── ServicesSection.tsx   # Détail Digital, Arts (sélecteur A5-A1) et Boostage
        ├── WhyAbegemSection.tsx  # Arguments clés ABEGEM
        ├── ContactSection.tsx    # Formulaire validé + liens WhatsApp et réseaux
        ├── Footer.tsx            # Pied de page complet
        └── ResilientImage.tsx    # Affichage sécurisé des images avec secours visuel
```

---

## 2. Modifier facilement vos informations sans connaissances techniques

### A. Ajouter votre Gmail et vos réseaux sociaux
Ouvrez le fichier `src/config/siteConfig.ts` et remplissez simplement les guillemets vides `''` :
- `gmail.address` : ex. `'votre.email@gmail.com'`
- `facebook.url` : ex. `'https://www.facebook.com/votrepage'`
- `instagram.url` : ex. `'https://www.instagram.com/votrecompte'`
- `tiktok.url` : ex. `'https://www.tiktok.com/@votrecompte'`
- `other.url` : ex. votre lien LinkedIn ou YouTube

### B. Mettre à jour les services ou les formats
Ouvrez le fichier `src/data/abegemData.ts` pour ajuster les descriptions, les offres (`SECTORS`), les formats de portraits (`PORTRAIT_FORMATS`) ou les points forts (`WHY_ABEGEM_PILLARS`).

---

## 3. Tester le site en local sur votre ordinateur

1. Installez **Node.js** (version 18 ou plus récente).
2. Ouvrez un terminal dans le dossier du projet.
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Lancez le serveur local :
   ```bash
   npm run dev
   ```
5. Ouvrez le lien affiché dans votre navigateur (ex. `http://localhost:3000`).

---

## 4. Déployer gratuitement sur Netlify via GitHub (Automatique)

Ce projet contient déjà le fichier `netlify.toml` configuré pour vous.

1. Créez un dépôt sur **GitHub** (par exemple `abegem-site-officiel`) et envoyez-y tous les fichiers du projet.
2. Connectez-vous à **Netlify** (`https://app.netlify.com`).
3. Cliquez sur **Add new site** → **Import an existing project** → choisissez **GitHub**.
4. Sélectionnez votre dépôt GitHub.
5. Vérifiez les paramètres suivants (détectés automatiquement grâce à `netlify.toml`) :
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
6. Cliquez sur **Deploy site**.

À chaque mise à jour envoyée sur votre dépôt GitHub, Netlify reconstruira et mettra en ligne le site automatiquement.

---

## 5. Éléments statiques vs fonctionnalités nécessitant un backend ultérieur

Le site actuel est une application frontend 100 % compatible avec l’hébergement statique Netlify (aucun secret ni clé privée exposée).

Pour aller plus loin ultérieurement, un serveur backend (ou un service comme Netlify Forms / Firebase / base de données) sera nécessaire pour envoyer automatiquement les e-mails du formulaire en arrière-plan sans passer par WhatsApp ou l’application mail du visiteur, ou pour stocker les messages dans une base de données.
