import {
  Paintbrush,
  Eye,
  Palette,
  Sparkles,
  Layout,
  Image,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Paintbrush,
    title: "Design UI/UX",
    description:
      "Nous créons des interfaces intuitives et esthétiques qui captivent vos utilisateurs dès le premier regard.",
    features: [
      "Recherche utilisateur et personas",
      "Wireframing et prototypage",
      "Design d'interface moderne",
      "Tests d'utilisabilité",
      "Design system personnalisé",
    ],
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Eye,
    title: "Identité de Marque",
    description:
      "Une identité visuelle forte et cohérente qui reflète l'essence de votre marque et vous démarque.",
    features: [
      "Logo et charte graphique",
      "Palette de couleurs unique",
      "Typographie de marque",
      "Éléments visuels distinctifs",
      "Guide de style complet",
    ],
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Palette,
    title: "Direction Artistique",
    description:
      "Nous définissons une vision créative cohérente qui guide tous vos supports de communication.",
    features: [
      "Concept créatif global",
      "Mood boards et inspirations",
      "Style photographique",
      "Direction de shootings",
      "Cohérence visuelle multi-supports",
    ],
    color: "from-accent/30 to-accent/10",
  },
  {
    icon: Sparkles,
    title: "Design d'Interaction",
    description:
      "Des micro-interactions et animations qui donnent vie à votre interface et créent de l'émotion.",
    features: [
      "Animations fluides et naturelles",
      "Micro-interactions engageantes",
      "Transitions élégantes",
      "Feedback visuel intuitif",
      "Expérience immersive",
    ],
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Layout,
    title: "Design Éditorial",
    description:
      "Une mise en page sophistiquée qui sublime votre contenu et facilite la lecture.",
    features: [
      "Hiérarchie visuelle claire",
      "Typographie harmonieuse",
      "Grilles et mise en page",
      "Traitement des images",
      "Lisibilité optimale",
    ],
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Image,
    title: "Design Visuel",
    description:
      "Des visuels impactants qui racontent votre histoire et captent l'attention de votre audience.",
    features: [
      "Illustrations personnalisées",
      "Iconographie sur-mesure",
      "Traitement d'images",
      "Compositions visuelles",
      "Assets graphiques uniques",
    ],
    color: "from-accent/30 to-accent/10",
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen font-inter">
      <Header />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="text-accent" size={32} />
              <h1 className="text-5xl md:text-6xl font-bold text-primary font-outfit">
                Nos Services Design
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Notre expertise en design couvre tous les aspects de
              l&apos;identité visuelle. De la conception à la réalisation, nous
              transformons vos idées en expériences visuelles mémorables.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-card rounded-3xl p-10 shadow-card-hover hover:shadow-elegant transition-all duration-700 animate-fade-in-up overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:scale-110 transition-all duration-500">
                        <Icon
                          className="text-accent group-hover:text-accent-foreground transition-colors duration-500"
                          size={32}
                        />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-card-foreground mb-3 font-outfit group-hover:text-accent transition-colors duration-500">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pl-[88px]">
                      {service.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500"
                          style={{
                            transitionDelay: `${idx * 0.1}s`,
                            transform: "translateX(-10px)",
                          }}
                        >
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          <span className="text-sm text-muted-foreground">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary via-primary to-accent/30 rounded-3xl p-12 md:p-16 text-center shadow-elegant animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 font-outfit">
              Prêt à créer quelque chose d&apos;exceptionnel ?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Discutons de votre projet et voyons ensemble comment nous pouvons
              donner vie à votre vision.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-card-hover"
            >
              Démarrer un projet
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
