"use client";
import { useState } from "react";
import { Ear, Lightbulb, Users, Rocket, Check } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Ear,
    title: "Écoute & Découverte",
    duration: "1-2 semaines",
    description:
      "Nous prenons le temps de comprendre votre univers, vos valeurs et votre vision.",
    details: [
      "Atelier de découverte approfondi",
      "Analyse de votre identité actuelle",
      "Étude de votre marché et concurrence",
      "Définition des objectifs design",
      "Brief créatif collaboratif",
    ],
    color: "bg-accent/10",
    accentColor: "text-accent",
  },
  {
    icon: Lightbulb,
    title: "Création & Exploration",
    duration: "2-3 semaines",
    description:
      "Notre équipe explore des concepts créatifs audacieux et innovants.",
    details: [
      "Recherches visuelles et mood boards",
      "Exploration de directions artistiques",
      "Création de concepts multiples",
      "Itérations et raffinements",
      "Présentation des propositions créatives",
    ],
    color: "bg-primary/10",
    accentColor: "text-primary",
  },
  {
    icon: Users,
    title: "Collaboration & Affinage",
    duration: "1-2 semaines",
    description:
      "Nous travaillons main dans la main avec vous pour perfectionner chaque détail.",
    details: [
      "Sessions de feedback structurées",
      "Ajustements collaboratifs",
      "Tests et validation",
      "Peaufinage des détails",
      "Préparation des livrables",
    ],
    color: "bg-accent/10",
    accentColor: "text-accent",
  },
  {
    icon: Rocket,
    title: "Livraison & Suivi",
    duration: "1 semaine",
    description:
      "Nous livrons tous les assets avec un guide complet et assurons un suivi attentif.",
    details: [
      "Livraison de tous les fichiers sources",
      "Guide de style détaillé",
      "Formation à l'utilisation",
      "Documentation complète",
      "Support post-livraison",
    ],
    color: "bg-primary/10",
    accentColor: "text-primary",
  },
];

const ProcessPage = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen font-inter">
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Rocket className="text-accent" size={32} />
              <h1 className="text-5xl md:text-6xl font-bold text-primary font-outfit">
                Notre Processus Créatif
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Une méthodologie éprouvée qui allie écoute, créativité et
              excellence. Chaque étape est pensée pour transformer votre vision
              en réalité design exceptionnelle.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-primary to-accent -translate-x-1/2" />

            <div className="space-y-24">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isEven = index % 2 === 0;
                const isActive = activeStep === index;

                return (
                  <div
                    key={index}
                    className={`relative flex flex-col lg:flex-row items-center gap-8 animate-fade-in-up ${
                      isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                    onMouseEnter={() => setActiveStep(index)}
                    onMouseLeave={() => setActiveStep(null)}
                  >
                    {/* Content Card */}
                    <div
                      className={`flex-1 ${isEven ? "lg:text-right lg:pr-12" : "lg:text-left lg:pl-12"}`}
                    >
                      <div
                        className={`bg-card rounded-3xl p-8 shadow-card-hover hover:shadow-elegant transition-all duration-700 cursor-pointer ${
                          isActive ? "scale-105" : ""
                        }`}
                      >
                        <div
                          className={`inline-block px-4 py-1 ${step.color} ${step.accentColor} rounded-full text-sm font-semibold mb-4`}
                        >
                          {step.duration}
                        </div>
                        <h3 className="text-3xl font-bold text-card-foreground mb-3 font-outfit">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {step.description}
                        </p>

                        <div
                          className={`space-y-3 transition-all duration-500 overflow-hidden ${
                            isActive
                              ? "max-h-96 opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          {step.details.map((detail, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center gap-3 ${isEven ? "lg:justify-end" : "lg:justify-start"}`}
                              style={{
                                transitionDelay: `${idx * 0.05}s`,
                              }}
                            >
                              <Check
                                className={`${step.accentColor} flex-shrink-0`}
                                size={18}
                              />
                              <span className="text-sm text-muted-foreground">
                                {detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Center Icon */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`w-24 h-24 bg-card rounded-full flex items-center justify-center shadow-elegant border-4 transition-all duration-700 ${
                          isActive
                            ? "border-accent scale-125 shadow-[0_0_40px_rgba(255,119,89,0.4)]"
                            : "border-primary/20"
                        }`}
                      >
                        <Icon
                          className={`transition-all duration-700 ${
                            isActive
                              ? step.accentColor
                              : "text-muted-foreground"
                          }`}
                          size={40}
                        />
                      </div>
                      {/* Pulse Effect */}
                      {isActive && (
                        <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
                      )}
                    </div>

                    {/* Empty Space for Layout */}
                    <div className="flex-1 hidden lg:block" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-32 bg-gradient-to-br from-primary via-primary to-accent/30 rounded-3xl p-12 md:p-16 text-center shadow-elegant animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 font-outfit">
              Commençons votre projet ensemble
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Chaque grand projet commence par une conversation. Partagez votre
              vision avec nous.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-card-hover"
            >
              Parlons de votre projet
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProcessPage;
