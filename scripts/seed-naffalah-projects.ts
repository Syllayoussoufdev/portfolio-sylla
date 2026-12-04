import "dotenv/config";
import { prisma } from "../lib/prisma";

/**
 * Script idempotent pour ajouter les réalisations NAFFALAH Technologies
 * dans tous les portfolios pertinents (/, /dev, /design, /video, /developpeur).
 */
async function seedNaffalahProjects() {
  console.log("=================================================================");
  console.log("   SYNCHRONISATION DES PROJETS NAFFALAH TECHNOLOGIES             ");
  console.log("=================================================================\n");

  const LINKS = {
    demo: "https://naffala-technologie.vercel.app/",
    wpadmin: "https://naffala-technologie.vercel.app/wpadmin",
    n8n: "https://virginia-victor-salaries-discounts.trycloudflare.com",
    whatsappBot:
      "https://wa.me/2250153663358?text=Bonjour%20NAFALLA%20Technologie%2C%20je%20souhaite%20discuter%20d%27un%20projet%20digital.",
    aiAgent: "https://compact-more-land-wit.trycloudflare.com/manager",
    figma:
      "https://www.figma.com/site/1z5hrlZ0LP1zQUw5OIWGyP/NAFFALA-TEHNOLOGIE-MAKET-SITE?node-id=0-1&p=f&t=bOEQSqit8G7Jp11i-0",
    canvaStrategie:
      "https://www.canva.com/design/DAHQR2ylH2s/SwqwHaCGm-d2vgHBHNaVLQ/edit",
    canvaCharte:
      "https://www.canva.com/design/DAHR-pIiPb4/Gb9xDZpzf2pM6KnHEbG8Dg/edit",
    drive:
      "https://drive.google.com/drive/folders/1Wt5vm7mqm4NWBGOqjhEqANYYj9UFWg0P",
  };

  const projectsData = [
    {
      slug: "naffalah-technologies-plateforme-web-ia",
      titre:
        "NAFFALAH Technologies — Écosystème Web (WordPress × Next.js), n8n & Agent IA",
      description:
        "Conception et déploiement d'un écosystème digital complet 360° pour NAFFALAH Technologies : site web hybride WordPress Headless × Next.js, back-office WP Admin, automatisations n8n, ChatBot IA WhatsApp sur numéro dédié et Agent IA Evolution IA.",
      coverImage:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
      client: "NAFFALAH Technologies",
      secteur: "Technologies, Services Digitaux & Intelligence Artificielle",
      ordre: 0,
      visible: true,
      featured: true,
      tags: [
        "Développement Web",
        "Next.js",
        "WordPress Headless",
        "n8n",
        "Agent IA",
        "WhatsApp Bot",
      ],
      links: {
        demo: LINKS.demo,
        wpadmin: LINKS.wpadmin,
        n8n: LINKS.n8n,
        whatsappBot: LINKS.whatsappBot,
        aiAgent: LINKS.aiAgent,
        figma: LINKS.figma,
        canvaStrategie: LINKS.canvaStrategie,
        canvaCharte: LINKS.canvaCharte,
        drive: LINKS.drive,
      },
      resultats: [
        "Site web hybride WordPress × Next.js ultra-rapide en production sur Vercel",
        "Qualification automatisée des prospects 24/7 via ChatBot IA WhatsApp dédié (+225 01 53 66 33 58)",
        "Orchestration des workflows métier et CRM sur n8n connecté à l'Agent IA Evolution IA",
        "Alignement complet entre stratégie de communication, charte graphique, maquette Figma et code",
      ],
      contenu: `### 1. Le problème du client
NAFFALAH Technologies avait besoin de bâtir une présence digitale complète, crédible et automatisée dès son lancement : une vitrine web moderne administrable facilement, un canal de conversation instantané capable de qualifier les demandes clients 24h/24 sur WhatsApp, ainsi qu'une infrastructure d'automatisation IA pour absorber la croissance sans surcharger l'équipe.

### 2. La solution technique & design
J'ai piloté l'ensemble de l'écosystème de bout en bout :
- **Architecture Web Hybride (WordPress × Next.js)** : Interface frontend performante déployée sur Vercel couplée à un back-office WordPress (/wpadmin) pour la gestion autonome des contenus.
- **Maquettage UI/UX & Identité** : Prototypage interactif complet sur Figma aligné sur la charte graphique et la stratégie de communication élaborées sur Canva.
- **Automatisation n8n & Agent IA (Evolution IA)** : Déploiement d'une instance n8n pour orchestrer les webhooks et les scénarios métier, reliée au manager Evolution IA.
- **ChatBot IA WhatsApp dédié** : Mise en place d'un numéro WhatsApp dédié (+225 01 53 66 33 58) connecté à l'agent conversationnel IA pour répondre aux prospects et lancer des discussions qualifiées en temps réel.

### 3. Les résultats concrets obtenus
Un écosystème digital clé en main, cohérent et immédiatement opérationnel : temps de réponse réduit à quelques secondes grâce au ChatBot WhatsApp IA, autonomie éditoriale totale via WP Admin, et expérience utilisateur premium sur mobile comme sur desktop.`,
      subPortfolios: ["dev", "developpeur"],
    },
    {
      slug: "naffalah-technologies-branding-strategie-ui-ux",
      titre:
        "NAFFALAH Technologies — Stratégie de Communication, Charte Graphique & Maquette Figma",
      description:
        "Direction artistique et stratégie de marque complète pour NAFFALAH Technologies : document de stratégie de communication, charte graphique officielle sur Canva et maquette de site web prototypée haute fidélité sur Figma.",
      coverImage:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
      client: "NAFFALAH Technologies",
      secteur: "Technologies & Communication Digitale",
      ordre: 0,
      visible: true,
      featured: true,
      tags: [
        "Design Graphique",
        "Branding & Com",
        "Design UI/UX",
        "Figma",
        "Canva",
        "Stratégie Digitale",
      ],
      links: {
        canvaStrategie: LINKS.canvaStrategie,
        canvaCharte: LINKS.canvaCharte,
        figma: LINKS.figma,
        demo: LINKS.demo,
        drive: LINKS.drive,
      },
      resultats: [
        "Stratégie de communication 360° structurée et prête à l'exécution",
        "Charte graphique complète garantissant une identité cohérente sur tous les supports",
        "Prototype interactif Figma validé et intégré au pixel près en Next.js",
        "Déclinaison promotionnelle immédiate avec affiches et supports digitaux",
      ],
      contenu: `### 1. Le problème du client
Pour s'imposer dans le secteur technologique et digital, NAFFALAH Technologies devait définir un positionnement clair, une identité visuelle mémorable et une maquette web moderne avant d'investir dans le développement et la publicité.

### 2. La solution technique & design
- **Stratégie de Communication (Canva)** : Définition des cibles, des messages clés, du ton éditorial, des canaux d'acquisition et du plan d'action digital.
- **Charte Graphique Complète (Canva)** : Création du système visuel (logo, palette chromatique, typographies, règles d'utilisation et déclinaisons social media).
- **Maquette Figma Prototypée** : Conception de l'architecture d'information, du parcours utilisateur mobile-first et du prototype interactif complet du site web.

### 3. Les résultats concrets obtenus
Une identité de marque forte et homogène qui a permis d'accélérer la phase de développement web (WordPress × Next.js) et de déployer immédiatement les supports promotionnels sur les réseaux sociaux.`,
      subPortfolios: ["design"],
    },
    {
      slug: "naffalah-technologies-campagne-video-ia",
      titre:
        "NAFFALAH Technologies — Affiches Promotionnelles & Vidéos Publicitaires IA",
      description:
        "Production de deux affiches promotionnelles haute conversion et de capsules vidéo générées et montées avec l'IA pour dynamiser les campagnes d'acquisition de NAFFALAH Technologies.",
      coverImage:
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
      client: "NAFFALAH Technologies",
      secteur: "Technologies, Production Vidéo IA & Acquisition",
      ordre: 0,
      visible: true,
      featured: true,
      tags: [
        "Vidéo IA",
        "Production Vidéo",
        "Affiches Promotionnelles",
        "Design Graphique",
        "Communication Digitale",
      ],
      links: {
        drive: LINKS.drive,
        canvaStrategie: LINKS.canvaStrategie,
        demo: LINKS.demo,
        whatsappBot: LINKS.whatsappBot,
      },
      resultats: [
        "2 affiches promotionnelles et capsules vidéo IA livrées et prêtes pour les campagnes Ads",
        "Format court dynamique pensé pour capter l'attention en moins de 3 secondes sur mobile",
        "Cohérence totale avec la charte graphique NAFFALAH Technologies et renvoi direct vers le ChatBot WhatsApp",
      ],
      contenu: `### 1. Le problème du client
NAFFALAH Technologies souhaitait disposer de créatifs publicitaires percutants (visuels statiques et vidéos courtes) capables d'attirer l'attention sur les réseaux sociaux et de rediriger efficacement les prospects vers son site web et son ChatBot WhatsApp dédié.

### 2. La solution technique & design
- **Création de 2 Affiches Promotionnelles & Vidéos IA** : Scénarisation, génération assistée par IA, habillage graphique respectant la charte de marque et montage rythmé optimisé pour les flux mobiles (Reels, TikTok, Facebook Ads, WhatsApp Status).
- **Centralisation des Livrables** : Mise à disposition organisée de l'ensemble des fichiers haute définition dans un dossier Google Drive dédié.
- **Intégration dans le Tunnel de Conversion** : Appels à l'action orientés vers le site web et la messagerie WhatsApp IA de NAFFALAH Technologies.

### 3. Les résultats concrets obtenus
Des supports promotionnels à fort impact visuel qui positionnent immédiatement NAFFALAH Technologies comme un acteur innovant et alimentent directement son tunnel d'acquisition automatisé.`,
      subPortfolios: ["video", "design"],
    },
  ];

  // Charger les sous-portfolios existants
  const subPortfolios = await prisma.subPortfolio.findMany({
    select: { id: true, slug: true },
  });
  const subMap = new Map(subPortfolios.map((s) => [s.slug, s.id]));

  for (const proj of projectsData) {
    const record = await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {
        titre: proj.titre,
        description: proj.description,
        contenu: proj.contenu,
        coverImage: proj.coverImage,
        client: proj.client,
        secteur: proj.secteur,
        ordre: proj.ordre,
        visible: proj.visible,
        featured: proj.featured,
        tags: proj.tags,
        links: proj.links,
        resultats: proj.resultats,
      },
      create: {
        slug: proj.slug,
        titre: proj.titre,
        description: proj.description,
        contenu: proj.contenu,
        coverImage: proj.coverImage,
        client: proj.client,
        secteur: proj.secteur,
        ordre: proj.ordre,
        visible: proj.visible,
        featured: proj.featured,
        tags: proj.tags,
        links: proj.links,
        resultats: proj.resultats,
      },
    });

    // Attacher aux sous-portfolios ciblés
    for (const spSlug of proj.subPortfolios) {
      const subId = subMap.get(spSlug);
      if (subId) {
        await prisma.subPortfolioProject.upsert({
          where: {
            subPortfolioId_projectId: {
              subPortfolioId: subId,
              projectId: record.id,
            },
          },
          update: { ordre: 0 },
          create: {
            subPortfolioId: subId,
            projectId: record.id,
            ordre: 0,
          },
        });
      }
    }

    console.log(
      `✅ Projet synchronisé : "${record.titre}" -> /projets/${record.slug} [portfolios: ${proj.subPortfolios.join(", ")}]`
    );
  }

  console.log("\n=================================================================");
  console.log("   SYNCHRONISATION NAFFALAH TECHNOLOGIES TERMINÉE AVEC SUCCÈS !  ");
  console.log("=================================================================\n");
}

seedNaffalahProjects()
  .catch((error) => {
    console.error("❌ Erreur lors du seed NAFFALAH :", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
