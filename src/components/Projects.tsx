import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

export function Projects() {
  return (
    <section id="projetos" className="py-16">
      <SectionTitle title="Projetos" n="02" />
      <ul className="border-t">
        {projects.map((p) => (
          <li key={p.n} className="reveal">
            <Link to="/projetos/$slug" params={{ slug: p.slug }} className="row group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b py-8 md:grid-cols-[auto_220px_1fr_auto]">
              <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
              <div className="shot col-span-3 aspect-[16/10] overflow-hidden rounded-md border bg-secondary md:col-span-1">
                <img src={p.image} alt={`Captura do projeto ${p.title}`} width={1280} height={800} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div>
                <h3 className="text-2xl font-medium transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc} <span className="ml-2 font-mono text-xs">{p.tags}</span></p>
              </div>
              <span className="flex items-center gap-4">
                <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{p.year}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border transition duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
