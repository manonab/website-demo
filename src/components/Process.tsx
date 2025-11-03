"use client";
import { Ear, Lightbulb, Users, Rocket } from "lucide-react";

const steps = [
  {
    icon: Ear,
    title: "Écoute",
    description:
      "Nous prenons le temps de comprendre vos besoins, vos objectifs et votre vision.",
  },
  {
    icon: Lightbulb,
    title: "Création",
    description:
      "Notre équipe conçoit des maquettes créatives et des prototypes interactifs.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Nous travaillons main dans la main avec vous pour affiner chaque détail.",
  },
  {
    icon: Rocket,
    title: "Livraison",
    description:
      "Votre site est mis en ligne avec un suivi continu pour garantir son succès.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-outfit">
            Notre Processus
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une méthodologie éprouvée pour transformer vos idées en réalité
            digitale.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-accent/20 -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center gap-8 animate-fade-in-up ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div
                    className={`flex-1 ${isEven ? "md:text-right" : "md:text-left"}`}
                  >
                    <div className="bg-card rounded-2xl p-8 shadow-card-hover hover:shadow-elegant transition-all duration-300">
                      <h3 className="text-2xl font-bold text-card-foreground mb-3 font-outfit">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-elegant">
                      <Icon className="text-accent-foreground" size={36} />
                    </div>
                    <div className="absolute -z-10 inset-0 bg-accent/20 rounded-full blur-xl" />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
