# Domaine Lo Carmalhon — V1 vitrine

Évolution de la démonstration existante, avec Next.js App Router, TypeScript et Tailwind CSS. La palette crème, les compositions, la typographie et le menu mobile sont conservés ; les accents s’accordent au logo officiel.

## Lancer et vérifier

Avec Node.js 22 et les dépendances déjà installées :

```bash
nvm use 22
npm run dev
```

Ouvrir http://localhost:3000.

```bash
npm run lint
npm run build
npx tsc --noEmit
```

Si l’environnement bloque les ports internes de Turbopack, vérifier aussi avec `npm run build -- --webpack`. Pour un serveur de développement dans ce cas : `npm run dev -- --webpack`.

## Organisation

- `data/domain.ts` : identité, adresse, caractéristiques, équipements, horaires, contacts, photos, galerie et navigation. C’est le point d’entrée pour actualiser les informations client.
- `app/(public)/page.tsx` : composition des sections, sans logique métier.
- `components/sections/` : sections de la page, rendues côté serveur.
- `components/site-header.tsx` : menu mobile, fermeture par Échap et accès clavier.
- `components/domain-photo.tsx` : `next/image`, emplacements vides et erreurs de chargement.
- `components/cottage-illustration.tsx` : ancienne illustration de démonstration, désormais inutilisée ; l’accueil emploie un placeholder neutre.
- `app/globals.css` : socle Tailwind neutre et hauteur du document.
- `app/layout.tsx` : structure HTML commune, sans cadre ni identité visuelle métier.
- `app/(public)/layout.tsx` : polices, métadonnées, header, navigation et footer publics.
- `app/(public)/public.css` : styles et variables de la vitrine, limités au cadre `.public-site`.
- `app/(public)/mentions-legales/` et `app/(public)/confidentialite/` : pages préparées, explicitement non définitives.
- `app/equipe/` : Auth, pages privées et API des dossiers ; accès aux dossiers fermé par défaut jusqu’à la recette réelle de développement.
- `modules/etats-des-lieux/` : formulaire fidèle, payload v1 et adaptateur de persistance.

La V1 vitrine initiale n’incluait ni base de données, ni authentification, réservation ou paiement. Les phases Équipe 3 et 4 ajoutent Auth et persistance privées de développement ; la vitrine conserve son périmètre initial.

## Logo et photographies

Le logo officiel est déjà présent dans `public/images/logo-domaine-lo-carmalhon.jpeg`. Il est importé statiquement avec `next/image`, sans recadrage, et sert aussi d’icône. Remplacer le fichier au même emplacement si nécessaire.

Placer les photographies validées dans :

| Sujet | Dossier |
| --- | --- |
| Image principale | `public/images/hero/` |
| Maison, cuisine, pièce de vie | `public/images/house/` |
| Chambres | `public/images/bedrooms/` |
| Terrasse et jardin | `public/images/outdoors/` |
| Piscine | `public/images/pool/` |
| Écurie, boxes, carrière, paddock | `public/images/equestrian/` |
| Autres vues | `public/images/gallery/` |

Dans `photos` de `data/domain.ts`, renseigner le chemin public (sans `public`) et un texte alternatif décrivant précisément la vraie photo :

```ts
house: {
  id: "house",
  label: "La maison",
  src: "/images/house/maison.jpg",
  alt: "Description de la photographie validée à renseigner",
},
```

Ce chemin est un exemple technique, aucun fichier photo de maison n’est encore fourni. Tant que `src` ou `alt` est vide, un emplacement explicite est affiché dans sa section. Pour ajouter une vue à la galerie, créer une entrée dans `photos`, puis l’ajouter à `photos` de l’album concerné dans `galleryAlbums` ; aucun JSX à modifier. La première photo renseignée sert de couverture. Un nouvel espace se crée en ajoutant un album avec son identifiant, son titre, sa description et ses photos. Les albums vides sont masqués ; si tous sont vides, les emplacements d’attente sont affichés. La photo principale utilise `photos.hero`.

Les trois photographies du jardin fournies le 14 novembre 2026 sont intégrées dans `public/images/outdoors/`, au format WebP (1086 × 1448 px). La vue d’ensemble alimente la section Extérieurs et la couverture de l’album « Le jardin ». `objectPosition` permet de régler le cadrage des couvertures. Les fichiers sont servis localement par `next/image`, sans stockage Supabase ni nouvelle dépendance.

Les 9 photographies retenues de la suite Kyoto, fournies le 7 décembre 2026, sont intégrées dans `public/images/bedrooms/kyoto/`, au format WebP (1086 × 1448 px). Elles présentent la chambre, le coin salon, les rangements, la salle de bain, la douche et les toilettes. Les anciennes photos n° 1, 6, 7, 9, 10, 11, 12 et 16 ont été retirées à la demande du propriétaire. L’album « Suite Kyoto » conserve l’ordre des vues restantes, avec « Kyoto — le lit » (ancienne photo n° 2) en couverture.

Les 9 photographies de la Chambre La Double fournies le 7 décembre 2026 sont intégrées dans `public/images/bedrooms/chambre-double/`, au format WebP (1086 × 1448 px). L’album « Chambre La Double » présente les lits, le coin bureau, les rangements et les détails de décoration, avec une vue d’ensemble en couverture. Chaque photo possède sa légende, son texte alternatif et son aperçu de chargement.

Les 8 photographies de la Chambre Azur fournies le 7 décembre 2026 sont intégrées dans `public/images/bedrooms/azur/`, au format WebP (1086 × 1448 px). L’album « Chambre Azur » présente les lits, la fenêtre, les rangements et la décoration inspirée du bord de mer, avec une vue d’ensemble en couverture. Chaque vue possède sa légende, son texte alternatif et son aperçu de chargement.

Les 7 photographies distinctes de la cuisine fournies le 7 décembre 2026 sont intégrées dans `public/images/house/cuisine/`, au format WebP (1152 × 1536 px). Le ZIP contenait 8 fichiers, dont un doublon exact du coin café, intégré une seule fois. L’album « La cuisine » présente une vue d’ensemble en couverture, l’agencement, le coin café, l’évier, la plaque de cuisson, l’espace repas et le plan de travail. Chaque photo possède sa légende, son texte alternatif et son aperçu de chargement.

Les 6 photographies de la salle de bain commune fournies le 7 décembre 2026 sont intégrées dans `public/images/house/salle-de-bain-commune/`, au format WebP (1086 × 1448 px). L’album « Salle de bain commune » présente la double vasque en couverture, une vue d’ensemble, la baignoire, la douche, les détails des vasques et le sèche-serviettes. Chaque photo possède sa légende, son texte alternatif et son aperçu de chargement.

Les 3 photographies des toilettes communes fournies le 7 décembre 2026 sont intégrées dans `public/images/house/toilettes-communes/`, au format WebP (1086 × 1448 px). L’album « Toilettes communes » présente une vue d’ensemble en couverture, la fenêtre et les étagères, puis une vue de face. Chaque photo possède sa légende, son texte alternatif et son aperçu de chargement.

`components/gallery-albums.tsx` affiche une carte par album, puis un dialogue natif avec la photo entière, son libellé, un compteur et des miniatures. Navigation par boutons, flèches du clavier ou balayage tactile ; fermeture par le bouton, Échap ou clic hors du dialogue. Le focus reste dans l’album ouvert puis revient à sa carte. Les autres photos sont montées uniquement à l’ouverture de l’album, avec les états de chargement et d’erreur ; le cadrage d’origine est conservé dans la visionneuse.

Le chargement utilise de petits aperçus intégrés, sans message ni panneau masquant la photo. Après ajout ou remplacement d’un fichier WebP, lancer `node scripts/generate-photo-previews.mjs` pour actualiser `data/photo-previews.json`. La couverture en grand est préparée au survol ou au focus ; une fois l’album ouvert, seules les deux vues voisines sont anticipées à basse priorité avec le même `srcset` que la photo affichée. Les erreurs de téléchargement restent signalées.

Les cartes s’adaptent à la largeur disponible. La visionneuse occupe l’écran sur téléphone, respecte ses marges de sécurité et propose des commandes d’au moins 48 px. Les légendes disposent d’une hauteur réservée ; sur écran bas en paysage, elles passent à côté de la photo et les miniatures sont masquées. Un défilement reste possible si le contenu dépasse, notamment avec un texte agrandi.

## Contacts

Les coordonnées sont centralisées dans `domain.contact` : `phone` au format international pour appeler, `phoneDisplay` pour le numéro affiché, `email`, `facebook`, `instagram` et `whatsapp` lorsqu’il sera confirmé. Les valeurs fournies le 14 novembre 2026 sont intégrées avec les icônes téléphone, Gmail, Facebook et Instagram. Les liens sociaux s’ouvrent dans un nouvel onglet annoncé aux lecteurs d’écran. Les SVG de marque proviennent de [Simple Icons](https://github.com/simple-icons/simple-icons), sous CC0, et sont intégrés localement sans dépendance ni requête tierce au chargement. Les liens ne sont affichés que lorsque leur coordonnée est renseignée.

Le lien de cartographie est calculé depuis l’adresse centrale, sans API ni carte embarquée.

## Informations encore attendues

- Numéro WhatsApp, s’il doit être proposé.
- Photos de la maison, des pièces, de la terrasse, de la piscine et des installations équestres ; photo principale du domaine.
- Tarifs, capacité maximale officielle et politique d’annulation.
- Règles concernant les animaux, Wi-Fi et parking.
- Modalités d’utilisation des installations équestres et accueil éventuel des chevaux.
- Informations légales : éditeur, responsable de publication, hébergeur, traitements de données, droits des images et coordonnées applicables.
- Nom de domaine de production.

## Avant publication

La préparation actuelle de livraison client est décrite dans
[ACTIVATION_PRODUCTION_ESPACE_EQUIPE.md](docs/ACTIVATION_PRODUCTION_ESPACE_EQUIPE.md).
Le module est fermé par défaut ; l’activation explicite est désormais possible
en Production avec les contrôles Auth/RLS conservés. Le propriétaire a désigné
`jijjjgsfdbrkvqvhyjwr` comme base de production ; le contrôle unique autorisé de
sauvegarde, PT409 et nettoyage Cloud a réussi. Ce projet cesse d’être utilisé
pour le développement. La fusion, l’ouverture et le déploiement restent à
autoriser. Les sections de phases ci-dessous conservent l’historique du projet.

Pour la livraison Vercel avec les états des lieux fermés et leur recette réelle
reportée, suivre [le guide de déploiement contrôlé](docs/DEPLOIEMENT_VERCEL_ESPACE_EQUIPE.md).
La PR reste en brouillon ; aucune fusion, promotion ou ouverture du module automatique.

Compléter les contacts et documents légaux, valider les contenus avec le client et renseigner `domain.siteUrl`. L’indexation reste volontairement désactivée (`robots` dans `app/(public)/layout.tsx`) pendant cette phase ; la revoir avant publication, puis ajouter URL canonique, sitemap et image de partage réelle. Aucun domaine ni image Open Graph fictif n’est déclaré.

## Fondations de l’Espace Équipe — phase 1

Le groupe `(public)` ne change pas les URL `/`, `/mentions-legales` et
`/confidentialite`. Le cadre public conserve son contenu et ses métadonnées ;
ses couleurs, polices et règles de présentation restent dans `.public-site`.
Tailwind reste le socle commun : le futur formulaire devra aussi isoler ses
styles des resets du framework pour reproduire exactement son HTML.

`app/equipe/layout.tsx` réserve un cadre indépendant sans créer de page.
Les URL d’équipe répondent donc 404. Ni authentification, ni base de données,
ni formulaire ne sont implémentés. Les métadonnées `noindex` ne remplacent pas
les futurs contrôles serveur et les autorisations RLS.

Le fichier client est conservé sans altération dans
`docs/references/Domaine_Lo_Carmalhon_Demo_Etat_des_lieux.html`, hors de `public/`.
Vérifier son intégrité avec :

```bash
sha256sum docs/references/Domaine_Lo_Carmalhon_Demo_Etat_des_lieux.html
# 9b368972d39ac663deb4ae88a9c29c767e956032b8603ac061dae875e30b10f0
```

Voir `modules/etats-des-lieux/README.md` pour les limites de la phase suivante.
Après un déplacement de routes, si TypeScript cite des anciens chemins dans
`.next/dev/types`, arrêter le serveur de développement et supprimer uniquement
le cache généré `.next/dev`, puis relancer les contrôles.

### Portage du formulaire — phase 2

Le formulaire React/TypeScript existe maintenant dans `modules/etats-des-lieux`,
sans import depuis les routes du site. Il reste inaccessible dans le déploiement
tant que l’authentification et les autorisations serveur ne sont pas intégrées.
Il conserve la référence HTML, son impression native et son payload JSON ; aucun
stockage n’est raccordé. Voir `docs/ESPACE_EQUIPE_PHASE_2.md` et le banc d’essai
local dans `tests/etats-des-lieux/README.md`.

### Authentification et autorisations — phase 3

L’intégration utilise Supabase Auth côté serveur, des cookies HttpOnly et une
vérification de membre actif dans PostgreSQL. Il n’y a pas d’inscription publique
dans l’application. La migration, l’initialisation du premier administrateur et
la configuration Auth/SMTP sont à examiner et exécuter manuellement, uniquement
sur le projet de développement. La recette réelle reste nécessaire avant de
monter le formulaire. Voir `docs/ESPACE_EQUIPE_PHASE_3.md` pour la configuration
et les limites actuelles ; aucun service distant n’est modifié par l’installation.

### Sauvegarde et gestion des dossiers — phase 4

Le formulaire existant est raccordé à une couche serveur Supabase, avec révision
atomique, RLS partagées entre actifs et suppression administrative confirmée.
Les trois routes `/equipe/etats-des-lieux`, `/nouveau` et `/[id]` restent fermées
par défaut : `TEAM_INSPECTIONS_ENABLED=false` tant que la recette Auth/RLS réelle
n’est pas validée. Elles sont aussi refusées en Vercel Production.

La migration SQL est fournie pour revue et application manuelle après autorisation,
sans exécution distante. « Effacer » réinitialise uniquement le formulaire affiché.
L’export JSON v1 et l’impression native sont conservés. Configuration, résultats
locaux, limites et étapes exactes de recette : `docs/ESPACE_EQUIPE_PHASE_4.md`.

### Recette et préparation — phase 5

Selon le propriétaire, les deux migrations ont depuis été appliquées et contrôlées
manuellement sur Supabase de développement. Ne pas les rejouer. Les tests réels
avec des comptes authentifiés restent à réaliser par le propriétaire ; les tests
locaux et le build ne les remplacent pas. Le module et le verrou de production
restent fermés.

L’audit de phase 5 met à jour Next.js et ses dépendances affectées, renforce les
tests de transport et du drapeau, et fournit une procédure autonome :
`docs/ESPACE_EQUIPE_PHASE_5.md` et `docs/ESPACE_EQUIPE_HANDOFF.md`. Ce dernier décrit
la recette réelle, les variables, Vercel, les conditions d’une publication future
et le retour arrière. Aucune mise en production n’est effectuée par cette phase.

## Contrôles manuels

Vérifier à 320, 375, 768, 1024 et 1440 px : absence de débordement, proportions du logo, menu mobile, ancres, liens légaux et retour à l’accueil. Au clavier : lien « Aller au contenu », Tab, Entrée, Échap dans le menu et focus visible. Vérifier aussi les photos sur connexion lente et une URL photo invalide, puis les trois contacts dès qu’ils sont fournis. Le site respecte la préférence de réduction des mouvements.

## Validation de cette V1 — 6 octobre 2026

- ESLint, TypeScript (`tsc --noEmit`) et compilation de production Webpack : réussis.
- `npm run build` exécuté : Turbopack reste bloqué ici par `binding to a port / Operation not permitted`, même après relance autorisée. La configuration du projet reste inchangée.
- Contrôle Chromium à 320, 375, 640, 768, 1024, 1440 et 1920 px : aucun débordement horizontal ; menu, ancres, fermeture par Échap, focus et proportions du logo vérifiés.
- Lien d’évitement, métadonnées, pages légales, absence de coordonnées vides cliquables et absence d’erreur JavaScript : vérifiés.
- Captures mobile et ordinateur inspectées. Aucun outil de test ajouté aux dépendances du projet.
- Les véritables photos et contacts n’étant pas encore fournis, leur contenu final et leur destination restent à valider lors de l’intégration.

## Évolution visuelle — maquette Stitch du 10 octobre 2026

La présentation reprend la composition de la maquette fournie : header compact, titre en deux styles, arche, chiffres clés en cartes, blocs d’équipements, panneaux d’informations pratiques et contact bordeaux. Le menu actif et la navigation clavier sont conservés. Le menu se replie désormais sous 1280 px pour conserver des liens lisibles.

- Newsreader (normal et italique) et Inter (variable) sont auto-hébergées via `next/font/local`, au format WOFF2 dans `app/fonts/`, avec leurs licences SIL OFL. Aucun appel à Google Fonts n’est effectué par le navigateur.
- Les icônes sont des SVG locaux regroupés dans `components/icon.tsx`.
- `DomainPhoto` propose quatre variantes visuelles : `hero`, `editorial`, `landscape`, `gallery`. Toutes continuent à utiliser les données `photos` et `gallery` dans `data/domain.ts`.
- Les images externes et les affirmations non confirmées du modèle Stitch (histoire du lieu, architecture, literie, etc.) n’ont pas été reprises. Les photographies du domaine restent à fournir.

Contrôles de cette évolution : ESLint, TypeScript et compilation Webpack réussis ; navigation, lien actif, clavier, logo et absence de débordement vérifiés dans Chromium à 320, 375, 640, 768, 1024, 1280, 1440 et 1920 px. Captures mobile et ordinateur inspectées. Aucun appel externe du navigateur pendant ces parcours. Le doré utilisé pour les textes est assombri (`#76592d`) pour améliorer le contraste sur les fonds clairs.

### Présentation des mentions légales

La page `/mentions-legales` utilise un fil d’Ariane, un en-tête éditorial et un encart unique « Version à compléter ». Un sommaire permet de rejoindre les cinq rubriques numérotées avec des ancres natives utilisables sans JavaScript. Il reste visible à gauche sur les fenêtres d’au moins 1024 × 700 px, et apparaît au-dessus du contenu sur les écrans plus petits. Son composant est `components/legal-notice.tsx`, avec des styles isolés dans `components/legal-notice.module.css`.

Le texte principal est à 16 px et les paragraphes sont limités à 68 ch pour faciliter la lecture. Les liens ont une hauteur minimale de 48 px ; les cibles des ancres sont décalées sous l’en-tête fixe. Les détails de l’éditeur et de l’hébergeur s’empilent sur téléphone, avec une mention explicite « À renseigner » pour chaque donnée absente. Le statut et les identifiants restent deux champs distincts pour que la présence de l’un ne masque pas l’absence de l’autre. La rubrique photo décrit les emplacements temporaires actuels de l’accueil.

Compléter les informations validées sur l’éditeur et l’hébergeur dans `data/legal.ts`. L’identité du domaine, son adresse et l’e-mail restent issus de `data/domain.ts`. Les valeurs absentes sont affichées comme « À renseigner ». La page demeure explicitement une version à compléter ; les garanties et coordonnées fictives de la maquette ne sont pas reprises.

## Amélioration de l’accueil — 14 octobre 2026

- Nom corrigé en **Domaine Lo Carmalhon**, y compris dans les métadonnées et les pages légales. Le fichier du logo a été renommé sans modifier l’image.
- Identité crème et rouge profond, Newsreader et Inter locales conservées. Corps de texte à 16 px, légendes agrandies, cibles tactiles de 48 px ou plus.
- Contact prioritaire dans le hero, navigation fixe au défilement, ancres dégagées sous l’en-tête et menu mobile à deux colonnes. Le menu se ferme par Échap avec retour du focus et lorsqu’on le quitte au clavier.
- Chiffres clés regroupés en une bande compacte ; listes d’équipements simplifiées et galerie sur deux colonnes sur téléphone, quatre à partir de 768 px.
- Tous les emplacements photo, y compris le hero, utilisent des placeholders neutres portant « Photographie à venir ». Les légendes restent hors de l’image pour préserver leur lisibilité. Les états de chargement et d’erreur utilisent le même cadre pour éviter les déplacements de contenu.
- Pour ajouter les vraies photos, renseigner toujours `src` et `alt` dans `photos` de `data/domain.ts`, puis déposer les fichiers dans `public/images/`. Aucune modification de composant n’est nécessaire.

Validation : ESLint, TypeScript et compilation de production Webpack réussis. Les principaux couples texte/fond mesurés dépassent 4,5:1. Le parcours navigateur de cette évolution n’a pas été exécuté : Chromium est bloqué dans le bac à sable et son lancement hors du bac à sable n’a pas été autorisé. Les contrôles manuels décrits plus haut restent à effectuer. Les coordonnées et les photos réelles restent à fournir.
