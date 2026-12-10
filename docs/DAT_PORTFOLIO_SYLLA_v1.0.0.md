# DOSSIER D'ARCHITECTURE TECHNIQUE & LIVRAISON (DAT)
## PORTFOLIO_SYLLA — Plateforme Multi-Profils, Catalogue d'Offres, Blog & Back-Office CMS

| Champ | Valeur |
| :--- | :--- |
| **Nom du projet** | `PORTFOLIO_SYLLA` (`portfolio-sylla` — `syllayoussouf.com`) |
| **Client / Titulaire** | **Sylla Youssouf — Communication Digitale & Web** (Abidjan, Côte d'Ivoire) |
| **Secteur d'activité** | Services Numériques, Design UI/UX & Graphique, Développement Web Full Stack, Automatisation n8n & IA |
| **Version de livraison** | `v1.0.0` *(version npm interne `0.1.0`)* |
| **Date de livraison** | 06/12/2026 |
| **Statut de publication** | **En ligne en production** — `https://syllayoussouf.com` |
| **Architecture & Conseil** | Sylla Youssouf — Creative Engineer & Architecte Logiciel |

---

## 0. Présentation du Projet & Objectifs

### 0.1 Présentation de l'entreprise, secteur, cible et modèle économique
**Sylla Youssouf — Communication Digitale & Web** est un studio indépendant de **Creative Engineering** basé à **Abidjan, Côte d'Ivoire** (`+225 05 94 56 49 93`, `contact@syllayoussouf.com`). L'activité couvre deux pôles complémentaires :
1. **Design UI/UX, Identité Visuelle & Communication Digitale** (entrée principale `/`, profils `/design`, `/video`) : logos, chartes graphiques, maquettes Figma, affiches, campagnes Facebook/Instagram Ads et production vidéo IA.
2. **Développement Web Full Stack & Automatisation IA** (entrée dédiée `/dev`, profil `/developpeur`) : sites vitrines et e-commerce, applications SaaS Next.js/React/Laravel, workflows n8n et agents conversationnels IA.

- **Cible :** PME, entrepreneurs, startups, institutions et annonceurs basés à Abidjan, en Côte d'Ivoire, en Afrique francophone et dans la diaspora.
- **Modèle économique :** Offres packagées clés en main en Francs CFA (`75 000` à `260 000 FCFA`), prestations à la carte dès `50 000 FCFA`, projets sur-mesure/SaaS sur devis personnalisé (`> 300 000 FCFA`) et abonnements de maintenance.

### 0.2 Objectifs métier et techniques
- **Objectifs métier :**
  - Présenter plusieurs positionnements métiers via une **architecture multi-profils dynamique** (`/`, `/dev`, `/design`, `/video`, `/liens`) administrable sans redéploiement.
  - Convertir les visiteurs en prospects qualifiés grâce au catalogue d'offres (`/services`), à un **wizard de brief 4 étapes** (`/demarrer`), aux liens WhatsApp préformatés et à un **assistant IA flottant** disponible 24h/24.
  - Renforcer l'autorité et l'engagement via des **études de cas structurées** (`/projets/[slug]`) et un **blog personnel** (`/blog`, `/blog/[slug]`) dédié au Design, au Web et à l'IA.
  - Maximiser la visibilité sur Google (**SEO**) et sur les moteurs IA génératifs (**GEO** : ChatGPT, Perplexity, Gemini, Claude) via `llms.txt`, `sitemap.xml` dynamique, `robots.txt` et données structurées JSON-LD (`Person`, `ProfessionalService`, `FAQPage`, `BlogPosting`).
- **Objectifs techniques :**
  - Offrir des temps de chargement rapides sur mobile (Next.js 16 App Router + Turbopack + React Server Components + CDN Cloudinary).
  - Centraliser 100 % de la gestion de contenu dans un **Back-Office sécurisé (`/admin`)** protégé par JWT HS256, fenêtre d'inactivité 24h / expiration absolue 48h et limitation de débit anti-brute-force.
  - Garantir la fiabilité par une suite de **58 tests automatisés** (`node:test` + `tsx`) et une validation stricte des entrées via **Zod v4**.

---

## 1. Dossier d'Architecture Technique (DAT)

### 1.1 Stack technique (vérité du code source — `package.json`)

| Catégorie | Technologie / Paquet | Version exacte | Rôle |
| :--- | :--- | :--- | :--- |
| **Framework Full Stack** | `next` | `16.4.2` | App Router, Turbopack, SSR/RSC, API Routes, Server Actions |
| **Bibliothèque UI** | `react` / `react-dom` | `19.3.0` | Rendu composants serveur & client |
| **Langage** | `typescript` | `^5` | Typage statique strict |
| **Styles** | `tailwindcss` / `@tailwindcss/turbopack` | `^4` | Design system utilitaire, variables CSS de thème |
| **Animations & 3D** | `gsap` / `@gsap/react` / `lenis` / `three` / `@react-three/fiber` / `@react-three/drei` | `^3.15.0` / `^2.1.2` / `^1.3.27` / `^0.186.1` / `^9.8.2` / `^10.7.9` | Animations fluides, scroll inertiel et scènes WebGL |
| **Icônes & Utilitaires CSS** | `lucide-react` / `clsx` / `tailwind-merge` | `^1.59.0` / `^2.1.1` / `^3.7.0` | Iconographie vectorielle et fusion de classes Tailwind |
| **Base de données & ORM** | `prisma` / `@prisma/client` / `@prisma/adapter-neon` | `^7.10.1` | ORM typé connecté à **Neon PostgreSQL Serverless** |
| **Validation & Sécurité** | `zod` / `jose` / `bcryptjs` | `^4.6.7` / `^6.2.12` / `^3.0.3` | Validation de schémas, JWT HS256, hachage mots de passe |
| **E-mails transactionnels** | `resend` | `^6.34.1` | Envoi d'e-mails depuis les formulaires de contact et briefs |
| **Tests & Qualité (dev)** | `tsx` / `eslint` / `eslint-config-next` | `^4.23.15` / `^9` / `16.4.2` | Exécution des 58 tests, scripts de seed et lint |

---

### 1.2 Architecture globale

```text
+-----------------------------------------------------------------------------+
|                        UTILISATEURS & CRAWLERS                              |
|  [ Visiteur / Prospect ]    [ Administrateur ]    [ Google & Bots IA ]      |
+------------+------------------------+----------------------+----------------+
             | HTTPS                  | HTTPS + Cookie JWT   | HTTPS
             v                        v                      v
+-----------------------------------------------------------------------------+
|            NEXT.JS 16.4.2 (VERCEL EDGE / NODE.JS RUNTIME)                   |
|  - Middleware (middleware.ts) : vérif JWT HS256 (24h idle / 48h abs)        |
|    sur /admin/* et /api/admin/* + renouvellement glissant                   |
|  - En-têtes sécurité (next.config.ts) : X-Frame-Options, nosniff,           |
|    Referrer-Policy, Permissions-Policy                                      |
|                                                                             |
|  [Pages Publiques]  /, /[profil], /projets/[slug], /blog/[slug],            |
|                     /services, /demarrer, /contact, /liens                  |
|  [Back-Office]      /admin/* (Dashboard, Projets, Blog, Profils, Médias,    |
|                     Compétences, Parcours, Offres, Leads, Messages, Stats)  |
|  [API & Actions]    /api/chat, /api/leads, /api/waitlist, /api/admin/media* |
|                     + Server Actions (app/admin/actions/*)                  |
|  [SEO / GEO]        /sitemap.xml, /robots.txt, /llms.txt, JSON-LD           |
+-------+-------------------+--------------------+-------------------+--------+
        | Prisma Adapter    | REST / SHA-1       | HTTPS API         | HTTPS
        v                   v                    v                   v
+---------------+   +---------------+   +----------------+   +----------------+
| NEON          |   | CLOUDINARY    |   | GROQ CLOUD API |   | RESEND & GA4   |
| PostgreSQL    |   | Stockage CDN  |   | Chatbot IA     |   | E-mails SMTP   |
| Serverless    |   | Médias Signés |   | (Cascade LLM)  |   | Analytics GA4  |
+---------------+   +---------------+   +----------------+   +----------------+
```

---

### 1.3 Modèle de données (MCD / MLD — `prisma/schema.prisma`)

La base PostgreSQL (Neon) comporte **20 modèles Prisma** et **5 énumérations** (`SkillType`, `ParcoursType`, `OfferStatus`, `LeadStatus`, `PostStatus`) :

| Domaine | Table (Modèle) | Clés & Champs principaux | Relations clés |
| :--- | :--- | :--- | :--- |
| **Portfolio & Projets** | `Project` | `id`, `titre`, `slug` (unique), `description`, `contenu`, `coverImage`, `links` (Json), `tags[]`, `ordre`, `visible`, `featured`, `client`, `secteur`, `resultats[]` | `coverMedia -> Media`, `mediaGallery -> ProjectMedia[]`, `subPortfolios -> SubPortfolioProject[]`, `visits -> Visit[]` |
| **Multi-Profils** | `SubPortfolio` | `id`, `slug` (unique), `label`, `description`, `actif` | 1-1 `Profile`, N-N `Project` (`SubPortfolioProject`), N-N `SkillCategory` (`SubPortfolioSkillCategory`) |
| **Templates & Pages** | `Profile` | `id`, `slug` (unique), `label`, `template`, `accent`, `hero` (Json), `sections` (Json), `variables` (Json), `variants` (Json), `about` (Json), `seoTitle`, `seoDescription`, `isDefault`, `actif` | `heroMedia -> Media`, `subPortfolio -> SubPortfolio` |
| **Médiathèque** | `Media` / `ProjectMedia` | `id`, `publicId` (unique), `url`, `width`, `height`, `format`, `bytes`, `alt` | Lié aux couvertures `Project`, `Profile`, `BlogPost` et galeries `ProjectMedia` |
| **Blog Personnel** | `BlogPost` | `id`, `titre`, `slug` (unique), `description`, `contenu`, `coverImage`, `categorie`, `tags[]`, `tempsLecture`, `statut` (`BROUILLON` \| `PUBLIE`), `featured`, `vuesCount`, `publishedAt` | `coverMedia -> Media` |
| **Compétences** | `SkillCategory` / `Skill` | `titre`, `slug`, `icon`, `nom`, `type` (`COMPETENCE` \| `OUTIL`), `niveau`, `pourcentage`, `ordre`, `visible` | `Skill.categoryId -> SkillCategory` ; N-N `SubPortfolio` |
| **Parcours** | `ParcoursItem` | `type` (`formation` \| `experience` \| `certification`), `titre`, `organisme`, `lieu`, `anneeDebut`, `anneeFin`, `enCours`, `tags[]`, `url`, `profilSlugs[]` | Filtrage multi-profils par `profilSlugs` |
| **Offres & Tarifs** | `ServiceOffer` / `ServicePack` | `slug` (unique), `famille`, `titre`, `livrables[]` / `servicesInclus[]`, `prixDepuis` / `prix` (FCFA), `delai`, `statut` (`DISPONIBLE` \| `BIENTOT` \| `LISTE_ATTENTE`), `misEnAvant` | `ServiceOffer.projectId -> Project` |
| **Preuve sociale & FAQ** | `Testimonial` / `FaqItem` | `auteur`, `role`, `entreprise`, `citation`, `accordEcrit` / `question`, `reponse`, `categorie` | `Testimonial.projectId -> Project` |
| **Acquisition & CRM** | `ProjectLead` / `WaitlistEntry` / `ContactMessage` | `typeProjet`, `objectif`, `budgetTranche`, `delai`, `nom`, `email`, `telephone`, `utm` (Json), `statut` (`NOUVEAU` \| `CONTACTE` \| `DEVIS_ENVOYE` \| `SIGNE` \| `PERDU`) | Tables indépendantes indexées par `statut` et `createdAt` |
| **Analytics & Config** | `Visit` / `SiteSettings` | `path`, `ip` (hash anonymisé SHA-256), `userAgent` / Singleton `nom`, `metier`, `emailPublic`, `whatsapp`, `cvUrl`, `github`, `linkedin`, `twitter`, `instagram` | `Visit -> Project` / `SubPortfolio` |

---

### 1.4 Structure du code (Arborescence commentée)

```text
portfolio-sylla/
├── app/
│   ├── (public)
│   │   ├── page.tsx                  # Accueil principal (/) profil Designer / Stratège
│   │   ├── [profil]/page.tsx         # Sous-portfolios dynamiques (/dev, /design, /video...)
│   │   ├── projets/                  # Catalogue (/projets) et études de cas (/projets/[slug])
│   │   ├── blog/                     # Vitrine Blog (/blog) et lecteur d'article (/blog/[slug])
│   │   ├── services/page.tsx         # Catalogue offres & packs en FCFA
│   │   ├── demarrer/page.tsx         # Wizard de cadrage & brief projet 4 étapes
│   │   ├── contact/ & liens/         # Page contact direct et hub social (/liens)
│   │   ├── sitemap.ts & robots.ts    # Sitemap XML dynamique & règles crawlers SEO/IA
│   ├── admin/
│   │   ├── login/page.tsx            # Connexion administrateur sécurisée
│   │   ├── (dashboard)/              # Back-office complet (blog, projets, profils, médias, leads, offres, parcours, compétences, messages, analytics, réglages)
│   │   └── actions/                  # 10 modules Server Actions CRUD sécurisés
│   ├── api/                          # 6 endpoints REST (chat, leads, waitlist, admin/media*)
│   └── generated/prisma/             # Client Prisma généré localement
├── components/                       # Composants UI modulaires (Navbar, Footer, FaqSection, Chatbot, blog/, admin/, motion/, icons/)
├── lib/                              # Accès données (prisma, auth, blog, profiles, skills, parcours, devcreative, analytics, rate-limit, validations/)
├── prisma/schema.prisma              # Schéma PostgreSQL complet (20 modèles)
├── public/                           # Assets statiques, logos monochromes, llms.txt
├── scripts/                          # Scripts idempotents de seed et maintenance (seed-profiles, seed-blog-posts, seed-naffalah-projects...)
├── tests/                            # 9 suites (58 tests unitaires et d'intégration)
├── docs/                             # Documentation de livraison officielle (DAT .md et .pdf)
├── middleware.ts                     # Garde d'authentification JWT Edge sur /admin et /api/admin
└── next.config.ts                    # Configuration Next.js, domaines images & en-têtes HTTP sécurité
```

---

## 2. Manuel de Déploiement et d'Exploitation (Runbook)

### 2.1 Installation en local (Nouveau poste développeur)

**Prérequis :** Node.js `>= 20`, npm, Git et un accès à une base PostgreSQL (Neon Serverless ou instance locale).

1. **Cloner le dépôt et installer les dépendances :**
   ```bash
   git clone https://github.com/Syllayoussoufdev/portfolio-sylla.git
   cd portfolio-sylla
   npm install
   ```
   *(Le hook `postinstall` exécute automatiquement `prisma generate`.)*
2. **Configurer les variables d'environnement :**
   ```bash
   cp .env.example .env
   ```
   Renseigner les clés requises (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, etc.) dans `.env`.
3. **Synchroniser le schéma PostgreSQL et générer le client Prisma :**
   ```bash
   npx prisma db push
   npx prisma generate
   ```
4. **Initialiser les données de base (optionnel sur base vierge) :**
   ```bash
   npx tsx scripts/seed-profiles.ts
   npx tsx scripts/seed-blog-posts.ts
   ```
5. **Lancer le serveur de développement ou vérifier la qualité :**
   ```bash
   npm run dev          # Lance Next.js sur http://localhost:3000
   npm test             # Exécute les 58 tests automatisés
   npx tsc --noEmit     # Vérifie le typage TypeScript
   ```

---

### 2.2 Variables d'environnement (`.env.example`)

> **Règle de sécurité :** Aucun secret réel ne doit figurer dans ce document ni être commité dans le dépôt Git (`.env` est ignoré via `.gitignore`).

| Variable | Portée | Description |
| :--- | :---: | :--- |
| `DATABASE_URL` | Serveur | Chaîne de connexion PostgreSQL Neon poolée (`-pooler`, utilisée au runtime) |
| `DATABASE_URL_UNPOOLED` | Serveur / CLI | Chaîne de connexion Neon directe sans `-pooler` (utilisée par `prisma db push` / migrations) |
| `ADMIN_EMAIL` | Serveur | Adresse e-mail autorisée pour la connexion au Back-Office `/admin` |
| `ADMIN_PASSWORD_HASH` | Serveur | Empreinte **Bcrypt** du mot de passe administrateur (obligatoire en production) |
| `ADMIN_PASSWORD` | Dev uniquement | Mot de passe en clair de secours en local si le hash n'est pas défini |
| `AUTH_SECRET` | Serveur | Clé secrète aléatoire (>= 32 caractères) signant les cookies JWT HS256 |
| `CLOUDINARY_CLOUD_NAME` | Serveur | Nom du cloud Cloudinary |
| `CLOUDINARY_API_KEY` | Serveur | Clé API Cloudinary pour la signature d'upload |
| `CLOUDINARY_API_SECRET` | Serveur | Secret API Cloudinary (strictement serveur, jamais préfixé `NEXT_PUBLIC_`) |
| `RESEND_API_KEY` | Serveur | Clé API Resend pour l'envoi des e-mails transactionnels |
| `CONTACT_EMAIL` | Serveur | Adresse destinataire des notifications de contact et briefs |
| `CONTACT_FROM_EMAIL` | Serveur | Adresse expéditrice vérifiée sur Resend |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Client | Identifiant Google Analytics 4 (ex. `G-XXXXXXXXXX`, chargé selon consentement) |
| `NEXT_PUBLIC_SITE_URL` | Client & Serveur | URL canonique de production (`https://syllayoussouf.com`) |
| `GROQ_API_KEY` | Serveur | Clé API GroqCloud pour l'assistant IA flottant (strictement serveur) |
| `GROQ_MODEL` | Serveur | Modèle LLM prioritaire optionnel (défaut : `openai/gpt-oss-20b` avec cascade de secours) |

---

### 2.3 Procédure de mise en production (CI/CD — Vercel)

Le site est **actuellement déployé en production** sur **`https://syllayoussouf.com`** via déploiement continu **GitHub (`main`) -> Vercel**.

1. **Validation locale avant déploiement :**
   ```bash
   npx tsc --noEmit
   npm test
   npm run build        # Exécute : prisma generate && next build
   ```
2. **Déploiement automatique (CI/CD) :**
   Tout `git push origin main` déclenche automatiquement sur Vercel :
   - l'installation des dépendances (`npm install` + `prisma generate`),
   - la compilation Next.js 16 Turbopack (`npm run build`),
   - le basculement sans interruption de service (zero-downtime) sur `https://syllayoussouf.com`.
3. **Configuration hébergeur & domaine :**
   - Toutes les variables de la section 2.2 sont renseignées dans **Vercel -> Project Settings -> Environment Variables** (environnement *Production*).
   - Le domaine `syllayoussouf.com` (et `www.syllayoussouf.com`) est relié via enregistrements DNS `A`/`CNAME` avec certificat SSL/TLS renouvelé automatiquement par Vercel.
   - Toute évolution de schéma Prisma doit être appliquée avant le push via `npx prisma db push` (en utilisant `DATABASE_URL_UNPOOLED`).

---

### 2.4 Sauvegardes et consultation des logs

- **Sauvegardes de la base de données (Neon PostgreSQL) :**
  - Neon assure nativement le **Point-in-Time Recovery (PITR)** et le branching instantané depuis la console Neon.
  - Export SQL manuel de sauvegarde hors-ligne :
    ```bash
    pg_dump "$DATABASE_URL_UNPOOLED" --no-owner --no-acl -F c -f backup_portfolio_sylla_$(date +%F).dump
    ```
- **Sauvegarde des médias :** Tous les visuels téléversés sont hébergés de manière redondante sur **Cloudinary**.
- **Consultation des logs en production :**
  - **Vercel Dashboard -> Logs (Runtime & Build Logs)** : filtrage par route (`/api/chat`, `/api/leads`, `/admin/*`), code HTTP (`4xx`/`5xx`) et temps de réponse.

---

## 3. Documentation Fonctionnelle et API

### 3.1 Règles métier clés
1. **Authentification & Session Administrateur (`middleware.ts`, `lib/auth.ts`) :**
   - Cookie HTTP-only `admin_session` signé en **JWT HS256** (`jose`).
   - Double expiration stricte : **24 heures d'inactivité** (prolongée automatiquement après 15 min d'activité) et **48 heures maximum absolu** depuis `loginAt`.
   - Limitation de débit anti-brute-force : verrouillage après **5 échecs consécutifs**.
2. **Chatbot IA Flottant (`app/api/chat/route.ts`) :**
   - Contexte métier injecté dynamiquement depuis la base (`buildChatbotSystemPrompt()`).
   - Quotas anti-abus : **20 messages / 10 minutes par IP** ; historique tronqué aux 8 derniers échanges.
   - **Cascade de résilience LLM** sur GroqCloud : tente successivement `GROQ_MODEL`, `openai/gpt-oss-20b`, `openai/gpt-oss-120b`, `qwen/qwen3.8-27b`, `llama-3.3-70b-versatile` puis `llama-3.1-8b-instant`.
3. **Gestion de la Médiathèque (`app/api/admin/media/*`) :**
   - Upload direct navigateur -> Cloudinary sécurisé par signature **SHA-1** émise côté serveur (`/api/admin/media/sign`), restreint aux dossiers `portfolio/projets` et `portfolio/profils`.
   - Garde d'intégrité à la suppression (`DELETE /api/admin/media/[id]`) : retourne `400` si le média est encore référencé comme couverture ou galerie d'un projet.
4. **Blog & Engagement (`/blog`, `/blog/[slug]`) :**
   - Calcul automatique du temps de lecture (`estimateReadingTime`, base 200 mots/min), compteur atomique `vuesCount`, partage 1-clic WhatsApp/LinkedIn/X et injection automatique dans `/sitemap.xml`.
5. **Tracking Analytics respectueux de la vie privée (`lib/analytics.ts`) :**
   - Enregistrement des visites dans `Visit` sans cookie tiers ; adresses IP anonymisées par hachage **SHA-256** avant stockage.

---

### 3.2 Documentation des API REST (`/api/*`)

| Méthode | Endpoint | Auth | Paramètres attendus (Body / Params) | Réponses clés |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/chat` | Public | Aucun | `200` : `{ status: "ok" }` (santé du chatbot) |
| `POST` | `/api/chat` | Public | Body JSON : `messages[]` (`role`: `user`\|`assistant`, `content` 1-1500 car.), `page` (opt) | `200` : Réponse IA · `400` : Invalide · `429` : Rate-limit · `503` : Clé Groq absente |
| `POST` | `/api/leads` | Public | Body JSON : `typeProjet`, `objectif`, `budgetTranche`, `delai`, `nom`, `email`, `telephone`, `message`, `consentement`, `utm` | `201` : `{ id, whatsappUrl, message }` · `400` : Erreur validation |
| `POST` | `/api/waitlist` | Public | Body JSON : `email`, `offreVisee`, `consentement` | `201` : Confirmation inscription · `400` : Erreur validation |
| `GET` | `/api/admin/media` | Cookie JWT | Aucun | `200` : `{ medias[] }` avec usages projets · `401` : Non autorisé |
| `POST` | `/api/admin/media` | Cookie JWT | Body JSON : `url` (req), `alt` (req), `publicId`, `width`, `height`, `format`, `bytes` (ou tableau) | `200`/`201` : Média(s) enregistré(s) · `400`/`401` |
| `POST` | `/api/admin/media/sign` | Cookie JWT | Body JSON : `folder` (`portfolio/projets` \| `portfolio/profils`) | `200` : `{ signature, timestamp, apiKey, cloudName, folder }` · `401`/`500` |
| `DELETE` | `/api/admin/media/[id]` | Cookie JWT | Param : `id` du média | `200` : Supprimé (Cloudinary + Neon) · `400` : Utilisé par un projet · `404` / `401` |

*En complément de ces 6 routes REST, le Back-Office utilise **10 modules de Next.js Server Actions** (`app/admin/actions/*`) tous protégés par vérification de session `getSession()` : `auth`, `blog`, `devcreative`, `messages`, `parcours`, `profiles`, `projects`, `settings`, `skills`, `subportfolios`.*

---

### 3.3 Rôles et permissions

| Profil | Consultation Vitrine, Projets & Blog | Formulaires, Briefs & Chatbot IA | Accès `/admin` & `/api/admin/*` | CRUD Complet (Projets, Blog, Profils, Offres, Médias, Leads) |
| :--- | :---: | :---: | :---: | :---: |
| **Visiteur Public / Prospect** | Oui (contenus `visible` / `PUBLIE` uniquement) | Oui (soumis à validation Zod & rate-limit) | Non (redirection `/admin/login` ou `401`) | Non |
| **Administrateur** (`role: admin`) | Oui | Oui | Oui (Cookie JWT HS256 24h/48h) | Oui (accès complet) |

---

## 4. Journal des Modifications (CHANGELOG) & Roadmap

### 4.1 Historique des versions

#### `v1.0.0` — 06/12/2026 (Livraison consolidée en production)
- **Architecture Multi-Profils :** Gestion dynamique des profils (`/`, `/dev`, `/design`, `/video`, `/developpeur`, `/liens`), des compétences, du parcours et des réglages globaux.
- **Études de Cas & Portfolio :** Refonte des projets réels en études de cas 3 blocs (*Problème / Solution / Résultats*), ajout de l'écosystème complet **NAFFALAH Technologies** et enrichissement des liens externes (WP Admin, n8n, ChatBot WhatsApp, Agent IA, Canva, Figma, Drive).
- **Catalogue d'Offres & Conversion :** Grille tarifaire FCFA (à partir de `50 000 FCFA`), packs clés en main, wizard de brief `/demarrer`, API `/api/leads` et `/api/waitlist`.
- **Gestionnaire de Blog Personnel :** Modèle `BlogPost`, Back-Office `/admin/blog` avec éditeur Markdown + prévisualisation live + sélecteur Cloudinary, espace public `/blog` & `/blog/[slug]` avec partage social et 3 premiers articles publiés.
- **SEO & GEO (IA) :** Sitemap dynamique (`/sitemap.xml`), `robots.txt` ouvert aux crawlers IA, `public/llms.txt`, FAQ accessible et balisage Schema.org JSON-LD.
- **Assistant IA & Qualité :** Chatbot flottant GroqCloud avec cascade de modèles, sécurité JWT 24h/48h et suite de **58 tests automatisés** validés.

### 4.2 Dettes techniques et points d'attention
1. **Mise à jour de sécurité Next.js :** Next.js `16.4.2` signale une recommandation officielle de mise à jour de sécurité lors du build (`next upgrade --agent=security`). À planifier prioritairement.
2. **Convention `middleware.ts` -> `proxy.ts` :** Next.js 16 déprécie le nom de fichier `middleware.ts` au profit de `proxy.ts` (migration automatisable via codemod officiel).
3. **Limitation de débit en mémoire (`lib/rate-limit.ts`) :** Le rate-limiting repose actuellement sur la mémoire du processus Node.js ; en environnement serverless multi-instances, un store distribué (Upstash Redis) garantira une persistance globale stricte.
4. **Suppression d'images liées au Blog :** Étendre le contrôle d'intégrité de `DELETE /api/admin/media/[id]` pour vérifier également la relation `coverForBlogPosts` en plus des projets.

### 4.3 Évolutions prévues (Roadmap v2)
- **Migration Next.js (patch sécurité) & `proxy.ts`**, plus passage du rate-limiting sur Redis/Upstash.
- **Newsletter & Capture d'audience Blog :** Formulaire d'abonnement aux nouveaux articles couplé à Resend Audiences / n8n.
- **Automatisations n8n natives :** Webhook automatique à la soumission d'un brief (`/api/leads`) vers Notion/CRM et notification WhatsApp instantanée.
- **Espace Client / Suivi de projet :** Portail léger permettant aux clients en cours de suivre l'avancement de leurs livrables et factures.

---

## 5. Coffre-fort des Accès (Modèle Sécurisé)

> **AVERTISSEMENT DE SÉCURITÉ CRITIQUE :**
> Les mots de passe, empreintes Bcrypt, clés API (`RESEND_API_KEY`, `GROQ_API_KEY`, `CLOUDINARY_API_SECRET`), secrets JWT (`AUTH_SECRET`) et URLs PostgreSQL contenant des identifiants **ne doivent JAMAIS être stockés dans ce document ni versionnés sur Git**.

### 5.1 Inventaire des services tiers
| Service / Ressource | Fournisseur | Rôle | URL d'administration | Statut |
| :--- | :--- | :--- | :--- | :---: |
| **Hébergement & CI/CD** | Vercel | Déploiement Next.js, Edge CDN, SSL automatique | `https://vercel.com` | Actif |
| **Nom de domaine & DNS** | Registrar DNS | Domaine `syllayoussouf.com` | `https://syllayoussouf.com` | Actif |
| **Base de données** | Neon (PostgreSQL Serverless) | Stockage relationnel & sauvegardes PITR | `https://console.neon.tech` | Actif |
| **Stockage & CDN Médias** | Cloudinary | Hébergement, redimensionnement & livraison WebP/AVIF | `https://console.cloudinary.com` | Actif |
| **Envoi d'e-mails** | Resend | E-mails transactionnels (contact & briefs) | `https://resend.com` | Actif |
| **API IA (Chatbot)** | GroqCloud | Inférence LLM temps réel pour l'assistant flottant | `https://console.groq.com` | Actif |
| **Mesure d'audience** | Google Analytics 4 & Search Console | Suivi trafic, conversions et indexation Google | `https://analytics.google.com` | Actif |
| **Dépôt Git** | GitHub | Code source (`Syllayoussoufdev/portfolio-sylla`) | `https://github.com/Syllayoussoufdev/portfolio-sylla` | Actif |
| **Passerelle de paiement** | *Non applicable en v1* | Devis et règlements hors ligne / Mobile Money direct | — | N/A |

### 5.2 Protocole de gestion des identifiants
- Conserver l'ensemble des accès dans un **gestionnaire de mots de passe chiffré** (**Bitwarden** ou **1Password**) avec authentification à deux facteurs (**2FA**) activée sur GitHub, Vercel, Neon, Cloudinary et le registrar DNS.
- Transmettre tout partage d'accès exceptionnel via un canal chiffré éphémère (Bitwarden Send ou fichier chiffré séparé) et effectuer une rotation immédiate des clés (`AUTH_SECRET`, clés API) en cas de suspicion d'exposition.

---

## 6. Recommandations Stratégiques, Exploitation & Maintenance (Volet Client)

### 6.1 Communication digitale & Acquisition : un site performant ne vend pas seul
Un site vitrine et un portfolio, même dotés d'une architecture Next.js ultra-rapide, d'un assistant IA et d'offres claires, **ne génèrent pas de chiffre d'affaires seuls s'ils restent invisibles**. Pour convertir régulièrement des entreprises et des décideurs à Abidjan comme à l'international, la plateforme `https://syllayoussouf.com` doit être alimentée en continu par un trafic qualifié issu des réseaux sociaux :
- **LinkedIn & Facebook (B2B / PME) :** publier chaque semaine un retour d'expérience, une étude de cas avant/après ou un extrait d'article du `/blog` renvoyant vers la lecture complète et le formulaire `/demarrer`.
- **Instagram, TikTok & WhatsApp Business :** partager des formats courts (démonstrations de sites web, automatisations n8n en action, coulisses de créations UI/UX) avec un appel à l'action direct vers `/liens` ou `/services`.
- **Campagnes ciblées (Meta Ads) :** promouvoir les packs d'entrée attractifs (`75 000 FCFA` à `210 000 FCFA`) auprès des dirigeants de PME, commerçants et porteurs de projets en Côte d'Ivoire.

### 6.2 Accompagnement en Stratégie Digitale (par Sylla Youssouf)
Dans le cadre d'un projet client ou d'un partenariat d'entreprise dans le secteur des services numériques et de la transformation digitale, confier le pilotage de la **stratégie de communication digitale** à **Sylla Youssouf** permet d'accélérer concrètement la croissance sur le marché ivoirien et régional :
- **Acquisition de nouveaux clients & partenaires B2B :** positionnement d'expert crédible permettant d'attirer des PME, agences partenaires et donneurs d'ordre à plus forte valeur ajoutée.
- **Génération régulière de demandes qualifiées :** mise en place d'un tunnel cohérent *Réseaux Sociaux -> Études de cas / Blog -> Brief `/demarrer` ou WhatsApp*, réduisant les échanges non qualifiés.
- **Construction d'une communauté engagée :** fidélisation d'une audience d'entrepreneurs et de professionnels grâce à des contenus pédagogiques réguliers sur le Design, le Web et l'IA.
- **Renforcement durable de la notoriété :** cohérence visuelle et éditoriale sur tous les points de contact pour devenir un réflexe évident sur Abidjan et en Afrique francophone.

### 6.3 SEO & GEO régulier (Référencement Google et moteurs IA)
Pour maintenir et faire progresser durablement la visibilité organique de `https://syllayoussouf.com` :
- **Rythme éditorial sur `/blog` :** publier 2 à 4 articles par mois répondant aux questions réelles des prospects (tarifs, délais, paiement Mobile Money, automatisation WhatsApp/n8n, refonte de site web à Abidjan).
- **Enrichissement continu des études de cas (`/projets/[slug]`) :** documenter chaque nouvelle réalisation réelle avec le triptyque *Problème / Solution / Résultats chiffrés* et mettre à jour `public/llms.txt`.
- **Fiche Google Business Profile :** maintenir la cohérence stricte du **NAP** (*Sylla Youssouf - Communication Digitale & Web*, *Abidjan, Côte d'Ivoire*, `+225 05 94 56 49 93`), publier des actualités mensuelles et solliciter systématiquement un avis Google après chaque livraison réussie.
- **Suivi Search Console & GA4 :** vérifier mensuellement l'indexation de `/sitemap.xml`, les requêtes génératrices de clics et le taux de conversion vers `/demarrer` et WhatsApp.

### 6.4 Maintenance technique annuelle
Pour garantir dans la durée la sécurité, la rapidité et la disponibilité sans interruption de la plateforme, l'offre d'abonnement de **maintenance technique annuelle avec Sylla Youssouf** est proposée à **15 000 FCFA / an**, incluant :
- **Mises à jour de sécurité :** application des correctifs critiques (Next.js, Prisma, dépendances npm et correctifs de vulnérabilités).
- **Surveillance de la disponibilité :** contrôle continu de l'accessibilité du site, des routes API, de la base Neon et du renouvellement SSL.
- **Petites corrections techniques :** ajustements mineurs d'affichage, correction de petits bugs fonctionnels et vérification des formulaires de contact/leads.
- **Suivi de l'hébergement & des quotas :** supervision des déploiements Vercel, de l'espace Cloudinary et de la santé de la base de données.
