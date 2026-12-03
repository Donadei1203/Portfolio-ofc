import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import danielCaesarImage from "../assets/daniel-caesar.webp.asset.json";
import aapmImage from "../assets/aapm-gerenciamento.png.asset.json";
import pulsePcImage from "../assets/pulsepc-monitor.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gustavo Donadei — Desenvolvedor front-end" },
      { name: "description", content: "Portfólio de Gustavo Donadei: desenvolvedor front-end que cria soluções para problemas, com interfaces web e banco de dados." },
      { property: "og:title", content: "Gustavo Donadei — Desenvolvedor front-end" },
      { property: "og:description", content: "Soluções para problemas reais: interfaces web, front-end e banco de dados." },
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
  { n: "01", title: "Daniel Caesar", desc: "Um percurso pela música e pelos álbuns do artista.", tags: "Site musical", year: "2026", href: "https://donadei1203.github.io/DC/", image: danielCaesarImage.url },
  { n: "02", title: "AAPM", desc: "Afiliados, camisetas, patrimônios e armários em um só lugar.", tags: "Sistema de gestão", year: "2026", href: "#projetos", image: aapmImage.url },
  { n: "03", title: "PulsePC", desc: "Desempenho do computador em tempo real, do desktop ao app mobile.", tags: "Monitoramento · Mobile", year: "2026", href: "#projetos", image: pulsePcImage.url },
] as const;

const techs = [
  ["HTML", "Estrutura semântica e acessível."],
  ["CSS", "Layouts responsivos e animações."],
  ["JavaScript", "Interatividade e lógica no navegador."],
  ["TypeScript", "Código tipado e mais organizado."],
  ["React", "Interfaces pensadas em componentes."],
  ["SQL", "Dados em MySQL e PostgreSQL."],
] as const;

const contacts = [
  ["E-mail", "mailto:gu1203.doman@gmail.com"],
  ["GitHub", "https://github.com/"],
  ["LinkedIn", "https://linkedin.com/"],
] as const;

const marquee = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "SQL", "MySQL", "PostgreSQL", "Resolução de problemas"];

function setup(node: HTMLDivElement | null) {
  if (!node) return;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
    { threshold: 0.15 },
  );
  node.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  const move = (e: PointerEvent) => {
    node.style.setProperty("--mx", `${e.clientX}px`);
    node.style.setProperty("--my", `${e.clientY}px`);
  };
  window.addEventListener("pointermove", move);
  return () => { io.disconnect(); window.removeEventListener("pointermove", move); };
}

function Index() {
  return (
    <div ref={setup} className="relative overflow-x-clip">
      <div className="cursor-glow" aria-hidden />
      <div className="blob blob-a" aria-hidden />
      <div className="blob blob-b" aria-hidden />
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

        <section className="relative flex min-h-[78vh] flex-col justify-center py-16">
          <div className="spin-badge absolute right-0 top-24 hidden h-32 w-32 lg:block" aria-hidden>
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-current font-mono text-[9px] uppercase tracking-[0.3em]"><textPath href="#c">front-end · dados · código · </textPath></text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl text-primary">✦</span>
          </div>
          <p className="anim-up flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" /> Disponível para projetos · São Paulo, BR
          </p>
          <h1 className="mt-8 text-[13vw] font-medium leading-[0.9] tracking-tighter sm:text-8xl lg:text-[9rem]">
            <span className="line"><span className="d1">Gustavo</span></span>
            <span className="line"><span className="d2 text-muted-foreground">Donadei<span className="text-primary">.</span></span></span>
          </h1>
          <div className="anim-up d4 mt-10 grid gap-8 border-t pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-md text-lg text-muted-foreground">
              Desenvolvedor front-end. Gosto de resolver problemas: interfaces claras no navegador e dados bem organizados por trás.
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
              Sou estudante e desenvolvedor front-end. Uso <span className="text-primary">HTML, CSS, JavaScript, TypeScript e React</span> para construir interfaces claras, e <span className="text-primary">SQL, MySQL e PostgreSQL</span> para organizar os dados por trás delas.
            </p>
            <div className="reveal mt-12 grid grid-cols-3 gap-6 border-t pt-6">
              {[["6", "tecnologias"], ["3", "projetos"], ["2", "bancos de dados"]].map(([v, l]) => (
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
                <a href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel={p.href.startsWith("http") ? "noopener noreferrer" : undefined} className="row group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b py-8 md:grid-cols-[auto_220px_1fr_auto]">
                  <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
                  <div className="shot col-span-3 aspect-[16/10] overflow-hidden rounded-md border bg-secondary md:col-span-1">
                    {p.image ? (
                      <img src={p.image} alt={`Captura do projeto ${p.title}`} width={1280} height={800} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    ) : (
                    <div className="flex h-full flex-col p-3 transition-transform duration-700 group-hover:scale-110">
                      <div className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />)}</div>
                      <div className="mt-3 h-2 w-1/2 rounded bg-primary" />
                      <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <div key={i} className="rounded bg-accent" />)}</div>
                    </div>
                    )}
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
          <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
}
