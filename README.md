# Lounito — Less noise.

Site vitrine français, statique, en HTML, Tailwind CSS (CLI) et JavaScript natif. Aucun framework ni bundler.

## Démarrer

```sh
npm install
npm run build
npm run preview
```

Ouvrir http://localhost:4173. `npm run dev` surveille la compilation CSS. Après une modification HTML ou JS, relancer `npm run build` pour mettre à jour la copie de publication.

## Structure

- Sept pages HTML à la racine ; en-tête et pied de page dupliqués pour rester disponibles sans JavaScript.
- `src/input.css` : styles et animations ; `tailwind.config.js` : palette de marque.
- `dist/` : site compilé autonome à publier, CSS inclus.
- `js/` : modules intro, navigation, défilement, filtres et formulaire.
- `assets/` : logos fournis, captures et favicon.

Les HTML source peuvent être ouverts directement pour consulter leur contenu et leur style. Les modules JavaScript nécessitent un serveur HTTP, les navigateurs bloquant généralement les modules sous file://.

## Déploiement statique

Netlify / Vercel : commande `npm run build`, répertoire de sortie `dist`, aucun framework. GitHub Pages : publier le contenu de `dist` avec une action de déploiement Pages. Les chemins relatifs acceptent les sous-répertoires. La page `404.html` est disponible pour le routage de l’hébergeur. Sites : configuration dans `.openai/hosting.json`.

## Contenu à finaliser

- Adresse e-mail réelle dans contact.html : [PLACEHOLDER].
- Clients, contextes, résultats et témoignages : [PLACEHOLDER]. Les captures fournies illustrent des projets sans attribution client ni résultats inventés.
- Brancher le service de formulaire dans `js/form.js`, avec gestion des erreurs HTTP et politique de confidentialité adaptée. Actuellement, les données ne sont ni transmises ni stockées ; le succès confirme uniquement la validation locale.
- Adapter sitemap.xml, robots.txt et les URL Open Graph au domaine final.
- Ajouter les mentions légales avec l’identité réelle de l’entreprise avant une ouverture publique.

## Accessibilité et animation

Navigation clavier, lien d’évitement, menu mobile avec fermeture Échap et focus contenu, erreurs associées aux champs, filtre annoncé aux lecteurs d’écran. L’introduction est jouée une fois par session et ignorée avec réduction des animations. Les contenus restent lisibles sans JavaScript. Les animations utilisent CSS, IntersectionObserver, requestAnimationFrame et Web Animations API.

## Vérifications effectuées

Compilation Tailwind réussie. Les sept pages ont été contrôlées dans Chromium aux largeurs 320, 390, 768, 1440 et 1920 px : aucun débordement horizontal et aucune erreur JavaScript. Menu mobile et Échap, filtres de projets, présélection du service, erreurs du formulaire, confirmation de démonstration et intro une fois par session vérifiés. Captures accueil mobile et bureau inspectées. Liens de ressources, ancres et unicité des identifiants contrôlés. Le score Lighthouse 95+ reste un objectif non mesuré ; Firefox et Safari ne sont pas testés.
