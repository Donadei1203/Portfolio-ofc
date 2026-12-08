import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Motion } from "../components/Motion";
import { projects, type Project } from "../data/portfolio";

export function ProjectPage({ project }: { project: Project }) {
  // Look up by slug: the loader hands over a deserialized copy on the client, so object
  // identity (indexOf) would differ between server and client render.
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length] ?? project;
  const blocks = [
    ["Problema", "O que precisava ser resolvido", project.problem],
    ["Desafio", "O que foi difícil ao criar", project.challenge],
    ["Resultado", "O que o projeto entregou", project.result],
  ] as const;

  return (
    <Motion key={project.slug}>
      <div id="inicio" className="mx-auto max-w-6xl px-5 sm:px-8">
        <Header />
        <section className="py-16">
          <Link to="/" hash="projetos" className="anim-up inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> todos os projetos
          </Link>
          <p className="anim-up mt-10 font-mono text-xs text-primary">({project.n}) {project.tags} · {project.year}</p>
          <h1 className="project-title mt-4 font-medium leading-[0.95] sm:text-7xl lg:text-8xl">
            <span className="line"><span className="d1">{project.title}<span className="text-primary">.</span></span></span>
          </h1>
          <div className="anim-up d4 mt-10 grid gap-6 border-t pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-lg text-lg text-muted-foreground">{project.desc}</p>
            {project.href ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-fill group inline-flex w-fit items-center gap-3 rounded-full border px-6 py-3 text-sm">
                Abrir projeto <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </a>
            ) : (
              <span className="font-mono text-xs text-muted-foreground">link em breve</span>
            )}
          </div>
          <div className="reveal shot mt-14 overflow-hidden rounded-lg border bg-secondary">
            <img src={project.image} alt={`Captura do projeto ${project.title}`} className="block h-auto w-full" />
          </div>
        </section>

        <section className="border-t">
          {blocks.map(([t, sub, text], i) => (
            <div key={t} className="reveal grid gap-6 border-b py-14 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-5xl">{t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{sub}</p>
              </div>
              <p className="text-xl leading-snug sm:text-2xl">{text}</p>
            </div>
          ))}
        </section>

        <Link to="/projetos/$slug" params={{ slug: next.slug }} className="reveal group my-20 flex items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-muted-foreground">próximo projeto</p>
            <p className="mt-2 text-4xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-6xl">{next.title}</p>
          </div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border transition group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <Footer />
      </div>
    </Motion>
  );
}
