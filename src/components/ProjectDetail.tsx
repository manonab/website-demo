import type { Project } from "@/lib/types/Project";
import ParallaxHero from "@/components/ui/ParallaxHero";
import KPIGrid from "@/components/ui/KPIGrid";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProcessTimeline from "@/components/ui/ProcessTimeline";
import CaseShell from "@/components/ui/CaseShell";
import CaseTOC from "@/components/ui/CaseTOC";

export default function ProjectDetail({
  project,
}: {
  project: Project | null;
}) {
  if (!project) {
    return (
      <div className="min-h-screen grid place-items-center">
        <p>Projet non trouvé</p>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <ParallaxHero
        bg={project.image}
        category={project.category}
        title={project.title}
        year={project.year}
        client={project.client}
      />

      <CaseShell toc={<CaseTOC />}>
        {/* Aperçu */}
        <section id="apercu" className="scroll-mt-24 space-y-6">
          <h2 className="text-2xl font-bold">Aperçu</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-accent font-semibold uppercase mb-2">
                Durée
              </p>
              <p className="text-lg font-semibold">{project.duration}</p>
            </div>
            <div className="md:col-span-3">
              <p className="text-xs text-accent font-semibold uppercase mb-2">
                Services
              </p>
              <div className="flex flex-wrap gap-2">
                {project.services.map((s, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-secondary/50 text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Défi & Approche */}
        <section id="defi" className="scroll-mt-24 mt-16">
          <h2 className="text-2xl font-bold mb-4">Le défi</h2>
          <p className="text-muted-foreground">{project.challenge}</p>
        </section>
        <section id="approche" className="scroll-mt-24 mt-10">
          <h2 className="text-2xl font-bold mb-4">Approche</h2>
          <p className="text-muted-foreground">{project.solution}</p>
        </section>

        {/* Processus */}
        <section id="processus" className="scroll-mt-24 mt-16">
          <h2 className="text-2xl font-bold mb-6">Processus créatif</h2>
          <ProcessTimeline steps={project.process} />
        </section>

        {/* Identité */}
        <section id="identite" className="scroll-mt-24 mt-16">
          <h2 className="text-2xl font-bold mb-6">Identité visuelle</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border p-6">
              <h3 className="font-semibold mb-4">Palette</h3>
              <div className="grid grid-cols-4 gap-3">
                {project.colors.map((c, i) => (
                  <div key={i} className="space-y-2">
                    <div
                      className="aspect-square rounded-xl border border-border"
                      style={{ background: c }}
                    />
                    <div className="text-[11px] text-muted-foreground font-mono text-center">
                      {c}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <h3 className="font-semibold mb-4">Typographie</h3>
              <div className="space-y-4">
                {project.typography.map((f, i) => (
                  <div key={i}>
                    <div
                      className="text-2xl font-bold"
                      style={{ fontFamily: f }}
                    >
                      Aa
                    </div>
                    <div className="text-[11px] text-muted-foreground">{f}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Résultats */}
        <section id="resultats" className="scroll-mt-24 mt-16">
          <h2 className="text-2xl font-bold mb-6">Résultats</h2>
          <KPIGrid items={project.results} />
        </section>

        {/* Galerie */}
        <section id="galerie" className="scroll-mt-24 mt-16">
          <h2 className="text-2xl font-bold mb-6">Galerie</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((img, i) => (
              <figure
                key={i}
                className="overflow-hidden rounded-2xl border border-border"
              >
                <Image
                  src={img}
                  alt={`${project.title} - ${i + 1}`}
                  className="h-[400px] w-full object-cover"
                  placeholder="blur"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </figure>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="m-20 rounded-3xl border border-accent/30 bg-accent/10 p-8 text-center">
          <h3 className="text-xl font-bold mb-3">
            Vous avez un projet similaire ?
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Discutons de votre vision et créons ensemble quelque chose
            d’exceptionnel.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2 font-semibold text-accent-foreground"
          >
            Démarrer un projet <ArrowRight size={18} />
          </Link>
        </section>
      </CaseShell>
    </div>
  );
}
