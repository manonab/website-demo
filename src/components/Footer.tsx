import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 font-outfit">
              Harmony<span className="text-accent">Motion</span>
            </h3>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Nous créons des sites vitrines qui racontent votre histoire avec
              élégance et mouvement.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 font-outfit">
              Liens rapides
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/portfolio"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Réalisations
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/process"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Processus
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 font-outfit">
              Informations
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  À propos
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  CGV
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/80">
          <p>
            &copy; {new Date().getFullYear()} Harmony Motion. Tous droits
            réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
