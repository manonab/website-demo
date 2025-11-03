"use client";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Restaurant Le Gourmet",
    category: "Restauration",
    image: project1,
    description: "Site vitrine élégant avec réservation en ligne",
  },
  {
    id: 2,
    title: "Boutique Élégance",
    category: "Mode",
    image: project2,
    description: "E-commerce luxueux avec expérience unique",
  },
  {
    id: 3,
    title: "Cabinet Architecture",
    category: "Architecture",
    image: project3,
    description: "Portfolio professionnel minimaliste",
  },
];

const categories = ["Tous", "Restauration", "Mode", "Architecture"];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredProjects =
    activeCategory === "Tous"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-outfit">
            Nos Réalisations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez quelques-uns de nos projets qui allient design et
            performance.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-accent text-accent-foreground shadow-card-hover"
                  : "bg-secondary text-secondary-foreground hover:bg-accent/20"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl shadow-card-hover hover:shadow-elegant transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-accent font-semibold text-sm mb-2">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-primary-foreground mb-2 font-outfit">
                  {project.title}
                </h3>
                <p className="text-primary-foreground/80 mb-4">
                  {project.description}
                </p>
                <Link href="">
                  <Button className="flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-300">
                    Voir le projet
                    <ExternalLink size={18} />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
