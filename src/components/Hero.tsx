import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import heroBg from "@/assets/hero-bg.jpg";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/30" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in-up font-outfit">
          Des sites vitrines qui racontent
          <br />
          <span className="text-accent">votre histoire</span>
        </h1>

        <p
          className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Avec élégance et mouvement, nous créons des expériences web uniques
          qui captivent vos visiteurs.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <Link href="/portfolio">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group px-8 transition-all duration-300 hover:scale-105"
            >
              Découvrez nos réalisations
              <ArrowRight
                className="ml-2 group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </Button>
          </Link>

          <Link href="/services">
            <Button
              size="lg"
              variant="default"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold px-8 transition-all duration-300"
            >
              En savoir plus
            </Button>
          </Link>
        </div>

        <div
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2 font-outfit">
              50+
            </div>
            <div className="text-primary-foreground/80">Projets réalisés</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2 font-outfit">
              98%
            </div>
            <div className="text-primary-foreground/80">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2 font-outfit">
              5 ans
            </div>
            <div className="text-primary-foreground/80">D&apos;expérience</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
