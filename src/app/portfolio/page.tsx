import { ArrowRight, Palette, Target, Sparkles } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    id: 1,
    slug: "restaurant-le-gourmet",
    title: "Restaurant Le Gourmet",
    category: "Identité Visuelle & Web",
    image: project1,
    description:
      "Création d'une identité visuelle élégante et d'un site vitrine qui reflète l'excellence culinaire",
    year: "2024",
    services: ["Design UI/UX", "Identité de marque", "Direction artistique"],
  },
  {
    id: 2,
    slug: "boutique-elegance",
    title: "Boutique Élégance",
    category: "Branding & E-commerce",
    image: project2,
    description:
      "Une expérience visuelle luxueuse qui sublime l'univers de la mode contemporaine",
    year: "2024",
    services: ["Design visuel", "Branding", "Photographie"],
  },
  {
    id: 3,
    slug: "cabinet-architecture",
    title: "Cabinet Architecture",
    category: "Portfolio Professionnel",
    image: project3,
    description:
      "Un portfolio minimaliste qui met en valeur l'excellence architecturale",
    year: "2023",
    services: ["Design éditorial", "Portfolio digital", "Direction artistique"],
  },
];

const PortfolioPage = () => {
  return (
    <div className="min-h-screen font-inter">
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Palette className="text-accent" size={32} />
              <h1 className="text-5xl md:text-6xl font-bold text-primary font-outfit">
                Nos Réalisations
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Découvrez comment nous transformons des visions en identités
              visuelles mémorables. Chaque projet est une histoire unique de
              créativité et d&apos;excellence design.
            </p>
          </div>

          {/* Stats Section */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="bg-card rounded-2xl p-8 text-center shadow-card-hover hover:shadow-elegant transition-all duration-500 hover:scale-105">
              <Target className="mx-auto mb-4 text-accent" size={40} />
              <div className="text-4xl font-bold text-primary mb-2 font-outfit">
                50+
              </div>
              <div className="text-muted-foreground">
                Projets design réalisés
              </div>
            </div>
            <div className="bg-card rounded-2xl p-8 text-center shadow-card-hover hover:shadow-elegant transition-all duration-500 hover:scale-105">
              <Sparkles className="mx-auto mb-4 text-accent" size={40} />
              <div className="text-4xl font-bold text-primary mb-2 font-outfit">
                15
              </div>
              <div className="text-muted-foreground">
                Identités de marque créées
              </div>
            </div>
            <div className="bg-card rounded-2xl p-8 text-center shadow-card-hover hover:shadow-elegant transition-all duration-500 hover:scale-105">
              <Palette className="mx-auto mb-4 text-accent" size={40} />
              <div className="text-4xl font-bold text-primary mb-2 font-outfit">
                98%
              </div>
              <div className="text-muted-foreground">Satisfaction client</div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="space-y-32">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={project.id}
                  className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center animate-fade-in-up`}
                  style={{ animationDelay: `${0.3 + index * 0.2}s` }}
                >
                  <div className="flex-1 w-full">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="group block"
                    >
                      <div className="relative overflow-hidden rounded-3xl shadow-elegant hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-700">
                        <div className="aspect-[4/3] overflow-hidden">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                          <div className="flex items-center gap-2 text-accent font-bold text-lg">
                            Découvrir le projet
                            <ArrowRight className="transition-transform group-hover:translate-x-2" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className={`flex-1 ${isEven ? "lg:pl-12" : "lg:pr-12"}`}>
                    <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
                      {project.category}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-outfit">
                      {project.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-3 mb-8">
                      {project.services.map((service) => (
                        <span
                          key={service}
                          className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-secondary-foreground"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-2 text-accent font-bold text-lg hover:gap-4 transition-all duration-300"
                    >
                      Voir l&apos;étude de cas
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PortfolioPage;
