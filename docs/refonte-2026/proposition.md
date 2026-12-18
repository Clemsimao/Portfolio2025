# Portfolio 2026 : nouvelle direction visuelle

Étude de design, pas une refonte livrée. Le site existant (`portfolio/`) n'a pas été modifié.

- **Direction retenue par Clément : piste 4 « L'actuel, en mieux »** : [`maquettes/piste-4-actuel-en-mieux.html`](maquettes/piste-4-actuel-en-mieux.html) (voir section 6)
- Maquette complète de la piste 1 : [`maquettes/piste-1-etagere.html`](maquettes/piste-1-etagere.html)
- Vignettes des deux autres pistes : [`maquettes/piste-2-salle-des-machines.html`](maquettes/piste-2-salle-des-machines.html), [`maquettes/piste-3-soiree.html`](maquettes/piste-3-soiree.html)
- Captures : `captures/` (voir « Captures » en fin de document)

Les maquettes sont des fichiers HTML autonomes : un double-clic suffit. Elles chargent leurs polices depuis Google Fonts.

---

## 1. État des lieux du portfolio actuel

**Stack** : Next.js 16 (App Router, tout en `'use client'`), Tailwind 4, framer-motion, next-themes, formulaire Web3Forms. Une seule page : barre de navigation, en-tête, « À propos », « Mes dernières réalisations », contact, pied de page.

**Ce qui marche**
- Base technique saine et récente, déploiement Vercel simple.
- Mode sombre déjà câblé (next-themes, variante `dark` de Tailwind).
- Ton chaleureux, première personne, en français.

**Ce qui a vieilli ou est faible**
- **Un gabarit reconnaissable.** Outfit + Ovo, fond dégradé en haut (`header-bg-color.png`), main qui salue, photo ronde, deux boutons pilule, cartes de projets avec un bouton flèche : c'est la structure d'un tutoriel de portfolio Next.js très diffusé. Rien ne dit « Clément » au premier écran.
- **Le positionnement date** : « Étudiant en Développement Web ». Ce que Clément fait aujourd'hui (apps mobiles Flutter et React Native, jeux, applications web installables) n'apparaît nulle part.
- **Les projets montrés sont des exercices de formation** (coffee-shop, API Pokédex, Kanban, le portfolio lui-même), et chaque carte affiche « En cours de déploiement ! » : aucun lien ne mène nulle part.
- **La typo ne fait pas ce qu'elle annonce** : la règle `* { font-family: Outfit }` de `globals.css` écrase tout, donc les nombreuses classes `font-Ovo` n'ont aucun effet (vérifié dans le CSS servi). Le site est en Outfit partout.
- **Couleur d'accent sans intention** : `#F0AD4E` (l'orange « warning » de Bootstrap), et le menu de thème est en bleu (`text-blue-600`), hors palette.
- **Trous visibles** : le bloc photo de « À propos » est vide, le fond de la section contact pointe vers `/footer-bg-color.png` qui n'existe pas dans `public/`.
- **Animation partout, donc nulle part** : chaque titre, paragraphe et champ a son propre fondu avec un délai, jusqu'à 1,5 s avant que les outils apparaissent. Aucun respect de `prefers-reduced-motion`.
- **Icônes en PNG doublées clair/sombre** (≈ 40 images dans `assets/`) alors que `lucide-react` est déjà installé.
- Détail de texte : « Total Energies Proxy Sud Ouest » ; l'entité s'écrit « Proxi ».

## 2. La patte de Clément (relevée sur ses projets perso)

Relevé fait en lecture sur ses dépôts perso. Le rapport ne cite que les quatre projets retenus pour le portfolio (Skroll, Flamingo Hustle, CinéPick, Trackly) ; les autres ont servi à confirmer les tendances sans être nommés.

Il a deux registres, très nets :

| | Registre « outil » | Registre « soirée / jeu » |
|---|---|---|
| Projets | CinéPick, Trackly (et ses autres outils) | Skroll, Flamingo Hustle (et ses autres jeux) |
| Fond | papier tiède (`#F7F2E9`, gris papier oklch teinte 80) ou charbon (`#0F1116`) | nuit violette ou marine (`#1B1740`, `#2A1B4A`) ou noir |
| Accent | **un seul**, à rôle défini : orange `#F25D3D`, bleu `oklch(.545 .19 262)`, ambre `#F0A44B` | néons francs : rose `#F03355` / `#FF4F8B`, lagon `#12C4B4`, mangue `#FFB627` |
| Typo d'affichage | **Bricolage Grotesque** (Trackly et plusieurs autres outils), Fraunces (CinéPick) | Bagel Fat One, Fredoka |
| Texte | Inter, DM Sans, Instrument Sans ; Martian Mono pour les chiffres | Fredoka, Nunito, Inter |
| Formes | cartes douces, filets fins, gros chiffres | pills, aplats francs, rondeurs |

Ce qui revient partout, et qu'il soigne :
- **Une règle de couleur écrite et tenue.** Trackly : « la couleur code le statut, l'icône code le type, jamais l'inverse ». Skroll : « le rouge est réservé au logo et aux titres-questions ». Flamingo : « 70 % Nuit ».
- **Des contrastes mesurés** (AA calculé, commenté dans le code) et un vrai mode sombre en jetons.
- **Chaque app a son identité propre**, pas de marque commune.
- **Un ton direct, en français, souvent tutoyé** : « Ton film. Ta séance. En deux clics. », « La soirée en points ».
- **Tout est scripté** : les visuels de Skroll et de Flamingo Hustle sont générés par script, jamais retouchés à la main.

Remarque honnête : le registre « outil » (papier crème, serif contrastée, accent terracotta) est aujourd'hui l'un des rendus les plus fréquents des sites générés. C'est bien son goût, mais un portfolio qui le reprend tel quel ressemblerait à beaucoup d'autres. Les pistes ci-dessous gardent ses outils (Bricolage, Martian Mono, l'accent unique, la règle de couleur) sans reprendre ce fond-là.

## 3. L'écart

- Le portfolio parle d'un **étudiant web** ; ses dépôts montrent un **développeur** qui livre des apps mobiles (Flutter, React Native), des jeux et du web installable.
- Le portfolio n'a **aucune règle de couleur ni de typo** ; ses apps en ont toutes une, écrite.
- Le portfolio **ne montre aucun projet vivant** ; CinéPick est en ligne, avec CI et 63 tests.
- Le gabarit est **uniforme** ; sa force est justement que chaque projet a une identité différente.

## 4. Trois pistes

### Piste 1 : « L'Étagère » (recommandée)

- **Intention** : le portfolio est une étagère neutre où chacun des quatre projets pose son propre objet, dans ses propres couleurs. On reprend le principe de Trackly à l'échelle du portfolio : le châssis se tait, les projets parlent.
- **Palette** : béton `#DAD9D4`, plaque `#E7E6E1`, encre `#151517`, gris doux `#56554F`, contreplaqué `#C7A373`. Pas d'accent fixe : l'accent est la couleur du projet survolé (`#F03355` Skroll, `#FF4F8B` Flamingo Hustle, `#EFB84F` CinéPick, `#2C67DC` Trackly).
- **Typo** : Bricolage Grotesque très condensée (`wdth 75`, 800) pour les titres, Instrument Sans pour le texte, Martian Mono pour les étiquettes et les stacks. Les trois viennent de ses propres projets.
- **Mise en page** : accroche à gauche, l'étagère pleine largeur en dessous, puis un index des projets en lignes (support, nom, rôle, stack, état), le parcours en trois temps, et un contact réduit à l'adresse en très grand.
- **Signature** : l'étagère. La **silhouette code le support** (téléphone ou navigateur), la **couleur est celle de l'app**. Au survol, l'objet se soulève, l'accent de toute la page prend sa couleur (surlignage du titre, carré du logo, soulignement du mail) et la légende donne le rôle et la stack.

### Piste 2 : « Salle des machines »

- **Intention** : le portfolio est un tableau de supervision de ses projets, traités comme un parc en production : « tout ce que je code finit en service ».
- **Palette** : charbon `#0F1116`, baie `#171A21`, texte `#E6E4DE`, ambre `#F0A44B` (en service), menthe `#62E0A6` (en ligne publiquement), gris `#5A606C` (en chantier). La couleur ne dit que l'état.
- **Typo** : Martian Mono partout, Bricolage Grotesque condensée pour les titres et les noms de projets.
- **Mise en page** : en-tête avec un témoin qui bat, accroche, puis un tableau de supervision (unité, projet, rôle, courbe d'activité sur 30 jours, état). Chaque ligne s'ouvre sur l'étude de cas.
- **Signature** : les courbes d'activité, idéalement tirées de vrais commits ou d'une vraie supervision.
- **Limite** : sombre + mono + un accent est aussi un rendu fréquent, et avec quatre projets dont trois en développement, le tableau montre surtout du « en chantier ».

### Piste 3 : « Salle de jeux »

- **Intention** : le portfolio est un salon de jeu ; le visiteur est le « joueur 2 », les projets sont des cartes qu'on retourne. Fidèle à Skroll et Flamingo Hustle.
- **Palette** : nuit prune `#1E1238`, prune claire `#2D1D52`, ivoire `#FFF4E6`, lavande `#C9BBE6`, corail `#FF6B5B`, citron `#F7E36A`, lagon `#2FD3C1`. Une palette à lui, distincte de celles de Skroll et de Flamingo.
- **Typo** : Bagel Fat One (titres, avec parcimonie), Fredoka (texte).
- **Mise en page** : accroche à gauche avec une pastille « Joueur 2 : vous », à droite une table où les cartes de projets sont étalées ; « Tirer une carte » ouvre un projet au hasard.
- **Signature** : la carte qu'on retourne, avec son dos maison.
- **Limite** : très drôle, mais CinéPick et Trackly (des outils) y rentrent mal, et elle parle moins à un recruteur.

## 5. Recommandation : la piste 1, « L'Étagère »

1. **Elle montre l'étendue.** Mobile ou web : la silhouette le dit avant même qu'on lise. Aucune autre piste ne met côte à côte deux jeux et deux outils sans que l'un écrase l'autre.
2. **Elle respecte sa règle d'or** : chaque app garde son identité. Le portfolio devient la vitrine de ces identités au lieu d'en imposer une de plus.
3. **Elle est faite de son propre vocabulaire** (grammaire de couleur de Trackly, Bricolage, Martian Mono) sans tomber dans le fond crème + serif + terracotta, devenu banal.
4. **Elle vieillit bien** : un nouveau projet, c'est un objet de plus sur l'étagère et une ligne de plus dans l'index.
5. On peut y greffer le meilleur des deux autres : un état « en service » par projet (piste 2) et un objet « carte » pour les jeux (piste 3).

### Pour la passer en vrai (si Clément valide)

- Remplacer Outfit/Ovo et la règle `*` par trois polices via `next/font` ; poser les jetons dans un `@theme` Tailwind 4 (comme Trackly), avec un mode sombre « atelier la nuit » (béton → `#17171A`, l'étagère reste en bois).
- Dessiner les objets en SVG ou en composants (pas en PNG), à partir des vraies couleurs de chaque dépôt.
- Une page d'étude de cas par projet (problème, choix, captures, ce que j'ai appris), en commençant par CinéPick, le seul en ligne.
- Une seule animation orchestrée (l'objet qui se soulève et l'accent qui bascule), `prefers-reduced-motion` respecté, le reste immobile.
- Supprimer framer-motion si plus rien ne l'utilise, et les PNG d'icônes au profit de `lucide-react`.

### Décidé par Clément (17/12/2026)

- Aucune des trois pistes telle quelle : il garde l'identité actuelle, en mieux (piste 4, section 6).
- Le site vouvoie le visiteur.
- Projets montrés : **Skroll, Flamingo Hustle, CinéPick et Trackly** uniquement. Les projets de l'ancien portfolio sortent. Aucun autre projet sans lui demander.

### Reste à décider par Clément

- **Le début du parcours** : la colonne « Avant » de la maquette est un texte à compléter.
- ~~Vouvoiement ou tutoiement~~ : tranché, le site vouvoie le visiteur.

## 6. Piste 4 : « L'actuel, en mieux » (retenue)

Clément garde l'identité de son portfolio. La piste 4 en conserve tout ce qui la fait reconnaître et corrige ce que l'état des lieux (section 1) a relevé. Maquette : [`maquettes/piste-4-actuel-en-mieux.html`](maquettes/piste-4-actuel-en-mieux.html), clair et sombre (bouton en haut à droite, ou `?theme=light` / `?theme=dark` dans l'adresse), desktop et mobile. Les images (photo, main, outils) sont des copies de `portfolio/src/assets` placées dans `maquettes/assets/`.

### Ce qui ne bouge pas

- **Une seule page**, même ordre : barre de navigation, accueil, à propos, réalisations, contact, pied de page.
- **Le ton** : première personne, chaleureux (« Bonjour, je suis Clément » et la main qui salue), le visiteur est vouvoyé.
- **Les polices Outfit et Ovo**, les boutons pilule, la photo ronde en ouverture, la barre de liens en pilule, le halo coloré en haut de page, le logo « Clément. » avec son point de couleur.
- **Clair et sombre**, avec un bouton de bascule.

### Ce qui change

| Relevé dans le site actuel | Dans la piste 4 |
|---|---|
| Ovo jamais affichée (la règle `* { font-family: Outfit }` écrase tout) | **Ovo réellement affichée** sur les titres, la navigation et le texte de présentation ; Outfit pour le texte courant et les boutons. Dans le code : supprimer la règle `*`, exposer les deux polices de `next/font` en variables CSS et les déclarer dans un `@theme` Tailwind pour que `font-Ovo` existe vraiment. |
| Accent `#F0AD4E`, l'orange « warning » de Bootstrap, texte blanc dessus peu lisible | **Abricot brûlé**, de la famille des oranges de CinéPick : `#E8693A` pour les aplats (texte encre dessus, 5,4:1), `#B94A22` pour les mots en couleur sur fond clair (5,0:1), `#F07A45` en sombre (7,0:1). Le menu de thème passe aussi à l'accent au lieu du bleu. |
| « Étudiant en Développement Web » | « Développeur d'applications **mobiles et web** », chapô sur les apps et les jeux, l'alternance et le mastère en une phrase. « Proxy » corrigé en « Proxi ». |
| Bloc photo de « À propos » vide | Le portrait, en rond, décalé sur un disque d'accent, avec une étiquette « Apps mobiles · web · jeux ». La photo actuelle ne fait que 316 px : une version plus grande (600 px au moins) serait plus nette. |
| Fond du contact pointant vers une image absente | Un halo dessiné en CSS (deux dégradés, clair et sombre), plus aucune image à charger. |
| Projets d'école, « En cours de déploiement ! » sur chaque carte | Les quatre projets retenus, même gabarit de carte (visuel + étiquette blanche), mais le visuel est un petit objet aux couleurs de l'app (idée reprise de L'Étagère : téléphone pour le mobile, fenêtre pour le web) et l'état est honnête : « En développement », « V1 en cours », ou un vrai bouton « Essayer » pour CinéPick. |
| Une animation par élément, jusqu'à 1,5 s d'attente, sections invisibles tant qu'on n'a pas défilé | **Une seule animation** : l'entrée de l'accueil, 0,6 s, en cascade courte. Tout le reste est visible d'emblée, avec de simples effets au survol. `prefers-reduced-motion` coupe tout. Dans le code : retirer les `whileInView` de framer-motion (ou l'envelopper dans `<MotionConfig reducedMotion="user">`). |
| Erreur React en console (« Encountered a script tag while rendering React component ») | Cause probable : `providers.jsx` n'installe le `ThemeProvider` qu'après le premier affichage, donc le script anti-flash de next-themes arrive après coup, côté client. Correctif : rendre le `ThemeProvider` d'emblée (supprimer l'état `mounted` de `providers.jsx`), `suppressHydrationWarning` étant déjà posé sur `<html>`. La maquette fait de même : le thème est posé avant le premier rendu, sans flash. |
| Champs du formulaire sans libellé (« Entrez votre nom » en simple texte indicatif) | Libellés visibles (« Votre nom », « Votre e-mail », « Votre message »), bouton « Envoyer le message » et message de confirmation qui reprend le même verbe. |
| Langages « HTML, CSS, JS, React, Next, Angular » | « Dart, TypeScript, JavaScript, React, Node », formations et projets à jour ; les outils gardent leurs icônes, avec leur nom à côté. |

### Captures avant / après

Dans `captures/`, même cadrage (1440 × 900), section par section :

| Section | Avant (actuel) | Après (piste 4) |
|---|---|---|
| Accueil | `actuel-1-accueil-clair.png`, `actuel-1-accueil-sombre.png` | `piste-4-clair-1-accueil.png`, `piste-4-sombre-1-accueil.png` |
| À propos | `actuel-2-a-propos-clair.png`, `actuel-2-a-propos-sombre.png` | `piste-4-clair-2-a-propos.png`, `piste-4-sombre-2-a-propos.png` |
| Réalisations | `actuel-3-projets-clair.png`, `actuel-3-projets-sombre.png` | `piste-4-clair-3-projets.png`, `piste-4-sombre-3-projets.png` |
| Contact | `actuel-4-contact-clair.png`, `actuel-4-contact-sombre.png` | `piste-4-clair-4-contact.png`, `piste-4-sombre-4-contact.png` |
| Pied de page | `actuel-5-pied-clair.png`, `actuel-5-pied-sombre.png` | `piste-4-clair-5-pied.png`, `piste-4-sombre-5-pied.png` |

Mobile (390 × 844), clair et sombre : `piste-4-clair-mobile-1-accueil.png` à `piste-4-clair-mobile-4-contact.png`, et les mêmes en `piste-4-sombre-mobile-*`.

### Pour la passer en vrai

Les changements tiennent dans les fichiers existants : `globals.css` (jetons, polices, accent), `layout.js` (variables de police), `providers.jsx` (erreur React), `header.jsx`, `about.jsx`, `work.jsx` et `assets.js` (textes et projets), `contact.jsx` (fond, libellés), `navbar.jsx` et `theme-toggle.jsx` (accent). Les visuels des quatre projets peuvent rester en CSS, comme dans la maquette, ou être remplacés par de vraies captures d'écran de chaque app.

## Captures

Prises dans le navigateur intégré d'Orca (1440 × 900, mobile en 390 × 844), dans `captures/` :

**Site actuel** (lancé en local avec `npx next dev`, thème clair et sombre) :
- `actuel-1-accueil-clair.png`, `actuel-1-accueil-sombre.png`
- `actuel-2-a-propos-clair.png`, `actuel-2-a-propos-sombre.png` (le bloc photo vide à gauche)
- `actuel-3-projets-clair.png`, `actuel-3-projets-sombre.png`
- `actuel-4-contact-clair.png`, `actuel-4-contact-sombre.png`
- `actuel-5-pied-clair.png`, `actuel-5-pied-sombre.png`

**Maquettes** :
- `piste-1-etagere-accueil.png` (premier écran), `piste-1-etagere-survol-trackly.png` (l'accent bascule au bleu de Trackly), `piste-1-etagere-pleine-page.png`, `piste-1-etagere-mobile.png`
- `piste-2-salle-des-machines.png`
- `piste-3-soiree.png`

Remarques relevées pendant les captures du site actuel : en développement, la console affiche une erreur React (« Encountered a script tag while rendering React component », due au `ThemeProvider` monté après coup dans `providers.jsx`), et la pleine page reste noire tant qu'on n'a pas fait défiler, car chaque section part d'une opacité nulle (`whileInView`).
