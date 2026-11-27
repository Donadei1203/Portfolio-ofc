import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gustavo Donadei — Desenvolvedor front-end" },
      { name: "description", content: "Portfólio de Gustavo Donadei: interfaces web com atenção ao design, usabilidade e detalhes." },
      { property: "og:title", content: "Gustavo Donadei — Desenvolvedor front-end" },
      { property: "og:description", content: "Interfaces web com atenção ao design, usabilidade e detalhes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Sobre", "#sobre"],
  ["Projetos", "#projetos"],
  ["Stack", "#tecnologias"],
  ["Contato", "#contato"],
] as const;

const projects = [
  { n: "01", title: "Dashboard financeiro", desc: "Dados organizados para decisões mais claras.", tags: "React · TypeScript", year: "2026" },
  { n: "02", title: "Catálogo digital", desc: "Uma vitrine simples, fluida e responsiva.", tags: "HTML · CSS · JavaScript", year: "2026" },
  { n: "03", title: "Organizador de tarefas", desc: "Mais foco no que precisa acontecer.", tags: "React · CSS", year: "2025" },
] as const;

const techs = [
  ["HTML", "Estrutura semântica e acessível."],
  ["CSS", "Layouts responsivos e animações."],
  ["JavaScript", "Interatividade e lógica no navegador."],
  ["TypeScript", "Código tipado e mais organizado."],
  ["React", "Interfaces pensadas em componentes."],
] as const;

const contacts = [
  ["E-mail", "mailto:gu1203.doman@gmail.com"],
  ["GitHub", "https://github.com/"],
  ["LinkedIn", "https://linkedin.com/"],
] as const;

const marquee = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Responsividade", "Usabilidade", "Detalhe"];

function Index() {
  return (
    <>
      <div className="progress" />
      <div id="inicio" className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="anim-down sticky top-0 z-50 -mx-5 flex items-center justify-between border-b bg-background/80 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
          <a href="#inicio" className="font-mono text-sm">gustavo<span className="text-primary">.</span>dev</a>
          <nav className="flex gap-5 text-sm text-muted-foreground sm:gap-8">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="nav-link hidden transition-colors hover:text-foreground sm:inline">{l}</a>
            ))}
            <a href="#contato" className="text-primary sm:hidden">Contato</a>
          </nav>
        </header>

        <section className="flex min-h-[78vh] flex-col justify-center py-16">
          <p className="anim-up flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" /> Disponível para projetos · São Paulo, BR
          </p>
          <h1 className="mt-8 text-[13vw] font-medium leading-[0.9] tracking-tighter sm:text-8xl lg:text-[9rem]">
            <span className="line"><span className="d1">Gustavo</span></span>
            <span className="line"><span className="d2 text-muted-foreground">Donadei<span className="text-primary">.</span></span></span>
          </h1>
          <div className="anim-up d4 mt-10 grid gap-8 border-t pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-md text-lg text-muted-foreground">
              Desenvolvedor front-end. Construo interfaces para a web com cuidado no design, na usabilidade e em cada detalhe.
            </p>
            <a href="#projetos" className="btn-fill group inline-flex w-fit items-center gap-3 rounded-full border px-6 py-3 text-sm">
              Ver projetos <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
          </div>
        </section>
      </div>

      <div className="marquee border-y py-5" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="mx-8 flex items-center gap-8 text-2xl font-medium text-muted-foreground">
              {t} <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section id="sobre" className="grid gap-10 py-28 md:grid-cols-[1fr_2fr]">
          <p className="reveal font-mono text-xs text-muted-foreground">(01) Sobre</p>
          <div>
            <p className="reveal text-2xl leading-snug sm:text-4xl">
              Sou estudante e desenvolvedor front-end. Uso <span className="text-primary">HTML, CSS, JavaScript, TypeScript e React</span> para unir estrutura, estilo e interatividade em experiências claras.
            </p>
            <div className="reveal mt-12 grid grid-cols-3 gap-6 border-t pt-6">
              {[["5", "tecnologias"], ["3", "projetos"], ["100%", "dedicação"]].map(([v, l]) => (
                <div key={l}>
                  <p className="text-3xl font-medium sm:text-5xl">{v}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projetos" className="py-16">
          <div className="reveal mb-10 flex items-end justify-between">
            <h2 className="text-4xl font-medium tracking-tight sm:text-6xl">Projetos</h2>
            <p className="font-mono text-xs text-muted-foreground">(02)</p>
          </div>
          <ul className="border-t">
            {projects.map((p) => (
              <li key={p.n} className="reveal">
                <a href="#projetos" className="row group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b py-8">
                  <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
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
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="tecnologias" className="py-24">
          <div className="reveal mb-10 flex items-end justify-between">
            <h2 className="text-4xl font-medium tracking-tight sm:text-6xl">Stack</h2>
            <p className="font-mono text-xs text-muted-foreground">(03)</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {techs.map(([name, desc], i) => (
              <div key={name} className="tech reveal bg-background p-6" style={{ animationDelay: `${i * 60}ms` }}>
                <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-10 text-xl font-medium">{name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <footer id="contato" className="border-t pt-24">
          <p className="reveal font-mono text-xs text-muted-foreground">(04) Contato</p>
          <a href="mailto:gu1203.doman@gmail.com" className="reveal group mt-6 block text-[11vw] font-medium leading-none tracking-tighter sm:text-8xl">
            Vamos <span className="text-primary transition group-hover:italic">conversar?</span>
          </a>
          <div className="reveal mt-12 flex flex-wrap gap-3">
            {contacts.map(([l, h]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" className="btn-fill inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm">
                {l} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </div>
          <div className="mt-24 flex justify-between border-t py-6 font-mono text-xs text-muted-foreground">
            <span>© 2026 Gustavo Donadei</span>
            <a href="#inicio" className="flex items-center gap-1 hover:text-foreground">Topo <ArrowUp className="h-3 w-3" /></a>
          </div>
        </footer>
      </div>
    </>
  );
}
