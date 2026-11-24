import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, ArrowUp } from "lucide-react";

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
  ["Início", "#inicio"],
  ["Sobre mim", "#sobre"],
  ["Projetos", "#projetos"],
  ["Tecnologias", "#tecnologias"],
  ["Contato", "#contato"],
] as const;

const code = [
  ["01", "const desenvolvedor = {", false],
  ["02", '  foco: "Front-end",', false],
  ["03", "  stack: [", false],
  ["04", '    "HTML", "CSS", "JavaScript",', true],
  ["05", '    "TypeScript", "React"', true],
  ["06", "  ],", false],
  ["07", '  detalhe: "faz a diferença"', false],
  ["08", "};", false],
] as const;

const projects = [
  { title: "Dashboard financeiro", desc: "Dados organizados para decisões mais claras.", tags: ["React", "TypeScript"], kind: "finance" },
  { title: "Catálogo digital", desc: "Uma vitrine simples, fluida e responsiva.", tags: ["HTML", "CSS", "JavaScript"], kind: "store" },
  { title: "Organizador de tarefas", desc: "Mais foco no que precisa acontecer.", tags: ["React", "CSS"], kind: "tasks" },
] as const;

const techs = [
  ["< >", "HTML", "Estrutura semântica"],
  ["#", "CSS", "Estilo e responsividade"],
  ["JS", "JavaScript", "Interatividade na web"],
  ["TS", "TypeScript", "Tipagem e organização"],
  ["{ }", "React", "Interfaces em componentes"],
] as const;

const contacts = [
  ["E-mail", "mailto:gu1203.doman@gmail.com"],
  ["GitHub", "https://github.com/"],
  ["LinkedIn", "https://linkedin.com/"],
] as const;

function Preview({ kind }: { kind: string }) {
  return (
    <div className="rounded-lg bg-secondary p-4">
      <div className="mx-auto h-32 rounded-md border bg-surface p-3">
        {kind === "finance" && (
          <div className="flex h-full flex-col">
            <span className="text-[10px] text-primary">Finança</span>
            <div className="mt-2 flex flex-1 gap-3">
              <div className="space-y-1.5 text-[8px] text-muted-foreground"><p>Visão geral</p><p>Transações</p><p>Relatórios</p></div>
              <div className="flex flex-1 flex-col">
                <span className="w-fit rounded bg-surface-raised px-2 py-0.5 text-xs font-semibold">R$ 4.280,00</span>
                <div className="mt-auto flex items-end gap-1.5">
                  {[30, 45, 40, 60, 55, 75, 70, 90].map((h, i) => (
                    <div key={i} className={i === 7 ? "w-3 rounded-sm bg-primary" : "w-3 rounded-sm bg-accent"} style={{ height: `${h * 0.5}px` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {kind === "store" && (
          <div>
            <span className="text-[10px] text-muted-foreground">studio.store</span>
            <p className="mt-1 text-sm font-medium">Menos, mas melhor.</p>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex h-12 items-center justify-center rounded bg-muted-foreground/70">
                  <div className="h-6 w-6 rounded bg-accent" />
                </div>
              ))}
            </div>
          </div>
        )}
        {kind === "tasks" && (
          <div>
            <span className="text-[10px] text-primary">flow.task</span>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {["A fazer", "Em progresso", "Concluído"].map((c) => (
                <div key={c} className="space-y-1.5 rounded bg-surface-raised/60 p-1.5">
                  <p className="text-[7px] text-muted-foreground">{c}</p>
                  <div className="h-4 rounded bg-accent" />
                  <div className="h-4 rounded bg-accent" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHead({ title, sub, tag }: { title: string; sub: string; tag: string }) {
  return (
    <div className="reveal mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-medium sm:text-3xl">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
      </div>
      <span className="eyebrow hidden sm:block">{tag}</span>
    </div>
  );
}

function Index() {
  return (
    <div id="inicio" className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
      <header className="glass anim-down sticky top-3 z-50 flex items-center justify-between rounded-md px-5 py-3.5 shadow-lg">
        <a href="#inicio" className="flex items-center gap-2 font-medium">
          <span className="font-mono text-primary">&lt;/&gt;</span> Gustavo Donadei
        </a>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {nav.map(([l, h], i) => (
            <a key={h} href={h} className={`nav-link ${i === 0 ? "text-primary" : "transition-colors hover:text-foreground"}`}>{l}</a>
          ))}
        </nav>
        <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" /> Desenvolvimento front-end
        </span>
      </header>

      <section className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="eyebrow anim-up">Portfólio profissional</p>
          <h1 className="anim-up d1 mt-5 text-5xl font-medium tracking-tight">Gustavo Donadei</h1>
          <p className="anim-up d2 shimmer mt-2 text-3xl font-medium">Desenvolvedor front-end.</p>
          <p className="anim-up d3 mt-5 max-w-sm text-muted-foreground">
            Desenvolvo experiências para a web com atenção ao design, à usabilidade e a cada detalhe da interface.
          </p>
          <div className="anim-up d4 mt-6 flex flex-wrap gap-3">
            <a href="#projetos" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90">
              Explorar projetos <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#sobre" className="inline-flex items-center gap-2 rounded-md border bg-secondary px-7 py-3 text-sm font-medium transition hover:bg-accent">
              Sobre mim <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="anim-zoom float relative lg:ml-auto lg:w-[420px]">
          <div className="glass absolute inset-0 translate-x-2 translate-y-2 opacity-50" />
          <div className="glass relative p-4 pb-8">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />)}
              <span className="ml-12">sobre-mim.tsx</span><span className="caret ml-1" />
            </div>
            <pre className="mt-5 font-mono text-[13px] leading-7">
              {code.map(([n, line, hl]) => (
                <div key={n} className="code-line flex gap-3" style={{ animationDelay: `${0.4 + Number(n) * 0.12}s` }}>
                  <span className={hl ? "text-primary" : "text-muted-foreground"}>{n}</span>
                  <span className={hl ? "text-primary" : ""}>{line}</span>
                </div>
              ))}
            </pre>
          </div>
          <span className="absolute -bottom-4 right-0 anim-pop rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-lg">
            <span className="mr-2 font-mono">{"{ }"}</span>Design encontra lógica.
          </span>
        </div>
      </section>

      <section id="sobre" className="reveal grid gap-8 border-t py-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">01 — Sobre mim</p>
          <h2 className="mt-4 text-3xl font-medium leading-snug">Design, lógica<br />e atenção ao<br />detalhe.</h2>
        </div>
        <div className="glass p-6 sm:p-8">
          <h3 className="text-xl font-medium">Sou Gustavo Donadei, desenvolvedor front-end.</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Utilizo HTML, CSS, JavaScript, TypeScript e React para construir interfaces para a web. Meu foco está em unir estrutura, estilo e interatividade em experiências claras e funcionais.
          </p>
          <ul className="mt-4 flex flex-wrap gap-6 text-xs text-primary">
            {["Interfaces responsivas", "Organização", "Usabilidade"].map((t) => <li key={t}>• {t}</li>)}
          </ul>
        </div>
      </section>

      <section id="projetos" className="py-10">
        <SectionHead title="Ideias que ganham interface." sub="Conceitos de projetos para explorar minha stack front-end." tag="02 — Projetos" />
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="glass reveal card-lift group p-2.5 pb-5">
              <Preview kind={p.kind} />
              <div className="px-2 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{p.title}</h3>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45 group-hover:text-primary" />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{p.desc}</p>
                <div className="mt-3 flex gap-2">
                  {p.tags.map((t) => <span key={t} className="rounded-full border px-3 py-1 text-xs">{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="tecnologias" className="py-10">
        <SectionHead title="Tecnologias que utilizo." sub="As ferramentas que fazem parte do meu desenvolvimento front-end." tag="03 — Tecnologias" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {techs.map(([icon, name, desc]) => (
            <div key={name} className="glass reveal card-lift group p-3 pb-6">
              <div className="flex justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-raised font-mono text-sm text-primary">{icon}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded border"><ArrowUpRight className="h-3.5 w-3.5" /></span>
              </div>
              <h3 className="mt-5 font-medium">{name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contato" className="mt-6 border-t pt-6">
        <div className="reveal grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-medium">Gustavo Donadei</h2>
            <p className="mt-2 text-sm text-primary">Desenvolvedor front-end</p>
            <p className="mt-2 text-xs text-muted-foreground">Interfaces para a web, com atenção aos detalhes.</p>
          </div>
          <div>
            <p className="eyebrow">Contato</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {contacts.map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" className="glass flex items-center justify-between rounded-md px-3 py-3 text-sm transition hover:-translate-y-1 hover:border-primary/60">
                  {l} <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 flex justify-between pb-4 text-[11px]">
          <span className="text-muted-foreground">© Gustavo Donadei · Portfólio pessoal</span>
          <a href="#inicio" className="eyebrow flex items-center gap-1">Voltar ao topo <ArrowUp className="h-3 w-3" /></a>
        </div>
      </footer>
    </div>
  );
}
