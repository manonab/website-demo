import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project1Detail1 from "@/assets/project-1-detail-1.jpg";
import project1Detail2 from "@/assets/project-1-detail-2.jpg";
import project2Detail1 from "@/assets/project-2-detail-1.jpg";
import project2Detail2 from "@/assets/project-2-detail-2.jpg";
import project3Detail1 from "@/assets/project-3-detail-1.jpg";
import project3Detail2 from "@/assets/project-3-detail-2.jpg";

import { Project } from "@/lib/types/Project";

export const projectsData = {
  "restaurant-le-gourmet": {
    title: "Restaurant Le Gourmet",
    category: "Identité Visuelle & Web",
    year: "2024",
    client: "Le Gourmet",
    duration: "4 mois",
    services: [
      "Stratégie de marque",
      "Design d'identité",
      "Développement web",
      "Photographie",
    ],
    image: project1,
    gallery: [project1Detail1, project1Detail2],
    challenge:
      "Créer une identité visuelle qui capture l'essence de la gastronomie française tout en restant moderne et accessible. Le restaurant souhaitait se positionner comme une destination culinaire raffinée sans être intimidante, attirant une clientèle variée tout en maintenant son prestige.",
    solution:
      "Nous avons développé une identité élégante basée sur des typographies classiques revisitées et une palette de couleurs chaleureuses inspirées des ingrédients naturels. L'approche combine tradition et modernité avec des éléments graphiques organiques qui évoquent la cuisine artisanale et des touches contemporaines pour une image accessible.",
    process: [
      {
        icon: "Lightbulb",
        title: "Recherche & Inspiration",
        description:
          "Immersion dans l'univers culinaire, étude de la concurrence, et création de mood boards raffinés.",
        details: [
          "Visite du restaurant et rencontre avec le chef",
          "Analyse des codes visuels de la gastronomie",
          "Exploration de typographies classiques et modernes",
          "Création de 3 directions artistiques",
        ],
      },
      {
        icon: "Palette",
        title: "Développement Visuel",
        description:
          "Création de l'identité complète avec logo, palette de couleurs et système typographique.",
        details: [
          "Design du logo et ses déclinaisons",
          "Sélection d'une palette terre et or",
          "Création d'éléments graphiques organiques",
          "Développement du guide de style",
        ],
      },
      {
        icon: "Sparkles",
        title: "Applications",
        description:
          "Déclinaison de l'identité sur tous les supports print et digital.",
        details: [
          "Design du site vitrine avec animations",
          "Création du menu et carte des vins",
          "Supports de communication (flyers, cartes)",
          "Signalétique et merchandising",
        ],
      },
    ],
    results: [
      "+45% de trafic sur le site web",
      "Reconnaissance immédiate de la marque",
      "Augmentation de 30% des réservations",
      "Prix du meilleur design culinaire 2024",
    ],
    colors: ["#2C3E50", "#E67E22", "#F39C12", "#ECF0F1"],
    typography: ["Playfair Display", "Montserrat"],
  },
  "boutique-elegance": {
    title: "Boutique Élégance",
    category: "Branding & E-commerce",
    year: "2024",
    client: "Élégance",
    duration: "6 mois",
    services: [
      "Design UX/UI",
      "Développement e-commerce",
      "Direction artistique",
      "Stratégie digitale",
    ],
    image: project2,
    gallery: [project2Detail1, project2Detail2],
    challenge:
      "Créer une expérience e-commerce luxueuse qui reflète l'exclusivité de la marque tout en restant accessible. Le défi était de traduire l'expérience tactile et sensorielle de la boutique physique dans un environnement digital, tout en optimisant les conversions sans compromettre l'esthétique premium.",
    solution:
      "Une direction artistique minimaliste et sophistiquée, avec une attention particulière portée à la photographie et aux détails d'interaction. Nous avons créé une expérience immersive avec des transitions fluides, une mise en scène photographique exclusive et une interface épurée qui met en valeur chaque pièce comme une œuvre d'art.",
    process: [
      {
        icon: "Lightbulb",
        title: "Stratégie de Marque",
        description:
          "Définition du positionnement et de l'univers visuel de la marque de mode contemporaine.",
        details: [
          "Ateliers de définition de marque",
          "Création de personas cibles",
          "Mapping de l'expérience client",
          "Benchmark du secteur luxe",
        ],
      },
      {
        icon: "Palette",
        title: "Identité Visuelle",
        description:
          "Création d'une identité épurée qui met en valeur les produits.",
        details: [
          "Logo minimaliste et intemporel",
          "Palette noir, blanc et or",
          "Typographie élégante et moderne",
          "Direction photographique exclusive",
        ],
      },
      {
        icon: "Sparkles",
        title: "Expérience Digitale",
        description:
          "Design d'une boutique en ligne immersive avec animations subtiles.",
        details: [
          "Interface e-commerce sur-mesure",
          "Animations et transitions fluides",
          "Mise en scène photographique",
          "Optimisation de l'expérience mobile",
        ],
      },
    ],
    results: [
      "+120% de conversions en ligne",
      "Temps passé sur le site +80%",
      "Taux de rebond réduit de 45%",
      "Mention spéciale Awwwards",
    ],
    colors: ["#000000", "#FFFFFF", "#D4AF37", "#F8F8F8"],
    typography: ["Bodoni Moda", "Inter"],
  },
  "cabinet-architecture": {
    title: "Cabinet Architecture",
    category: "Portfolio Professionnel",
    year: "2023",
    client: "Cabinet d'Architecture",
    duration: "5 mois",
    services: [
      "Design web",
      "Développement frontend",
      "Photographie architecturale",
      "Optimisation SEO",
    ],
    image: project3,
    gallery: [project3Detail1, project3Detail2],
    challenge:
      "Créer un portfolio digital qui sublime les projets architecturaux et reflète l'excellence du cabinet. L'enjeu était de présenter des projets complexes de manière claire et engageante, tout en permettant aux visiteurs d'apprécier les détails architecturaux et l'envergure des réalisations.",
    solution:
      "Un design éditorial minimaliste qui met les réalisations au premier plan, avec une navigation immersive et des transitions élégantes. L'interface utilise des grilles sophistiquées inspirées des plans architecturaux, des effets de parallaxe subtils et des galeries haute résolution permettant une exploration détaillée de chaque projet.",
    process: [
      {
        icon: "Lightbulb",
        title: "Audit & Stratégie",
        description:
          "Analyse du positionnement et définition de l'expérience utilisateur idéale.",
        details: [
          "Audit du portfolio existant",
          "Interviews avec les architectes",
          "Étude des portfolios de référence",
          "Définition de l'arborescence",
        ],
      },
      {
        icon: "Palette",
        title: "Design Éditorial",
        description:
          "Création d'une mise en page qui valorise les projets architecturaux.",
        details: [
          "Grilles de mise en page sophistiquées",
          "Hiérarchie visuelle claire",
          "Traitement photographique cohérent",
          "Typographie équilibrée",
        ],
      },
      {
        icon: "Sparkles",
        title: "Interface Interactive",
        description:
          "Développement d'une navigation fluide avec effets de parallaxe.",
        details: [
          "Galerie immersive avec zoom",
          "Transitions page à page fluides",
          "Filtres de projets intuitifs",
          "Optimisation performance",
        ],
      },
    ],
    results: [
      "+200% de demandes de devis",
      "Portfolio primé par CSS Design Awards",
      "Temps moyen de visite: 8 minutes",
      "Taux de conversion +65%",
    ],
    colors: ["#1A1A1A", "#FFFFFF", "#666666", "#F5F5F5"],
    typography: ["Helvetica Neue", "Georgia"],
  },
} satisfies Record<string, Project>;
