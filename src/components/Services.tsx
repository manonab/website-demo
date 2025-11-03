import { Paintbrush, MousePointerClick, Heart } from "lucide-react";

const services = [
  {
    icon: Paintbrush,
    title: "Un design sur mesure",
    description:
      "Chaque projet est unique. Nous créons des designs qui reflètent votre identité et captivent votre audience.",
  },
  {
    icon: MousePointerClick,
    title: "Des animations qui captivent",
    description:
      "Des micro-interactions et effets de scroll qui donnent vie à votre site et créent une expérience mémorable.",
  },
  {
    icon: Heart,
    title: "Un accompagnement humain",
    description:
      "De l'écoute à la livraison, nous sommes à vos côtés pour concrétiser votre vision avec bienveillance.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-outfit">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Notre approche combine créativité technique et vision stratégique
            pour des résultats exceptionnels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-card rounded-2xl p-8 shadow-card-hover hover:shadow-elegant transition-all duration-500 cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="absolute inset-0 bg-gradient-card rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <Icon
                      className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
                      size={32}
                    />
                  </div>

                  <h3 className="text-2xl font-bold text-card-foreground mb-4 font-outfit group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
