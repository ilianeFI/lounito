# Lounito

Site vitrine en français, en HTML, Tailwind CSS et JavaScript natif.

## Voir le site sur son ordinateur

Depuis le dossier du projet, avec Node.js et Python 3 installés :

```sh
npm ci
npm run build
npm run preview
```

Ouvrir http://127.0.0.1:4173/ dans un navigateur sur le même ordinateur. Garder le terminal ouvert pendant la visite. Ctrl+C arrête l’aperçu. Après une modification, relancer la compilation et actualiser la page.

## Contenu et publication

Les pages HTML à la racine contiennent le contenu éditorial. Les styles se trouvent dans `src/input.css` et les interactions dans `js/`. Le bouton de contact ouvre le profil Instagram @lounitoit. Les visiteurs y envoient eux-mêmes leur message.

Foseh Safar est présenté comme projet terminé. Les deux explorations MaBoutique et AdherentCdt disposent chacune d’une fiche statique.

La commande de compilation prépare `dist/` avec les pages, leurs images publiques et la feuille de style. Publier ce dossier chez l’hébergeur. Les URL de partage et le sitemap utilisent le domaine configuré pour Lounito.
