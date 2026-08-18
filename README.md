# INSTANT — agent IA de réponses instantanées

## Déployer sur Vercel (gratuit)

1. Créez un compte sur https://vercel.com (connexion possible avec GitHub).
2. Mettez ces 3 fichiers (`index.html`, `api/chat.js`, `.env.example`) dans
   un dossier, puis dans un dépôt GitHub (ou glissez-déposez le dossier
   directement dans Vercel si vous n'utilisez pas GitHub).
3. Sur Vercel : **New Project** → importez le dépôt (ou le dossier).
4. Avant de déployer, allez dans **Settings → Environment Variables** et ajoutez :
   - Nom : `ANTHROPIC_API_KEY`
   - Valeur : votre clé API (celle qui commence par `sk-ant-...`)
5. Cliquez sur **Deploy**. Vercel vous donne une adresse du type
   `https://votre-projet.vercel.app` — le site est en ligne et fonctionnel.

## Brancher votre propre nom de domaine

1. Achetez un domaine chez un registrar (OVH, Namecheap, Google Domains...).
2. Dans Vercel : **Settings → Domains** → entrez votre domaine.
3. Vercel affiche les enregistrements DNS à ajouter chez votre registrar
   (en général un enregistrement de type A ou CNAME).
4. Ajoutez-les dans les réglages DNS de votre registrar. La propagation
   prend généralement de quelques minutes à quelques heures.

## Tester en local avant de déployer (optionnel)

```bash
npm install -g vercel
vercel dev
```

Cela lance le site en local (avec la fonction `api/chat.js` fonctionnelle)
en lisant la clé depuis un fichier `.env` que vous créez à partir de
`.env.example`.

## Structure du projet

```
index.html       → le site (frontend)
api/chat.js       → le serveur relais qui protège votre clé API
.env.example      → où mettre votre clé (jamais commitée sur GitHub)
```
