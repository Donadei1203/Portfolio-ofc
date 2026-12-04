import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import danielCaesarImage from "../assets/DanielC.png";
import aapmImage from "../assets/aapm.png";
import pulsePcImage from "../assets/pulsepc.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gustavo Donadei — Estudante de tecnologia e desenvolvimento de sistemas" },
      { name: "description", content: "Portfólio de Gustavo Donadei, 17 anos, de Mogi das Cruzes: desenvolvimento web, front-end, banco de dados e IoT." },
      { property: "og:title", content: "Gustavo Donadei — Estudante de tecnologia e desenvolvimento de sistemas" },
      { property: "og:description", content: "Projetos práticos: front-end, SQL, MySQL, PostgreSQL e IoT." },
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
  ["Habilidades", "#habilidades"],
  ["Contato", "#contato"],
] as const;

const projects = [
  { n: "01", title: "Daniel Caesar", desc: "Um percurso pela música e pelos álbuns do artista.", tags: "Site musical", year: "2026", href: "https://donadei1203.github.io/DC/", image: danielCaesarImage },
  { n: "02", title: "AAPM", desc: "Afiliados, camisetas, patrimônios e armários em um só lugar.", tags: "Sistema de gestão", year: "2026", href: "https://github.com/Donadei1203/TCC_AAPM26.git", image: aapmImage },
  { n: "03", title: "PulsePC", desc: "Desempenho do computador em tempo real, do desktop ao app mobile.", tags: "Monitoramento · Mobile", year: "2026", href: "#projetos", image: pulsePcImage },
] as const;

const strong = [
  ["HTML", "Estrutura semântica e acessível.", 5],
  ["CSS", "Layouts responsivos e animações.", 5],
  ["SQL", "A base para consultar e organizar dados.", 5],
  ["JavaScript", "Lógica e interatividade no navegador.", 4],
  ["TypeScript", "Código tipado e mais organizado.", 4],
  ["React", "Interfaces pensadas em componentes.", 4],
  ["MySQL", "Consultas, joins e modelagem no dia a dia.", 4],
  ["PostgreSQL", "Relacionamentos, índices e dados confiáveis.", 4],
  ["Node.js", "Servidor em JavaScript, do script à API.", 3],
  ["Vite", "Ambiente de dev rápido, build sem fricção.", 3],
  ["Python", "Automação, scripts e dados.", 3],
] as const;

const learning = [
  ["Arduino", "Protótipos e eletrônica para IoT.", 2],
  ["Angular", "Estrutura de aplicação em desenvolvimento.", 2],
  ["PHP", "Noções de servidor e integração com banco.", 2],
] as const;

const known = ["Python", "JavaScript", "HTML", "CSS", "SQL", "MySQL", "PostgreSQL", "Angular", "TypeScript", "Vite", "Express", "Node.js", "Arduino"];

const softSkills = [
  "Boa comunicação",
  "Trabalho em equipe",
  "Resolução de problemas",
  "Proatividade",
  "Empatia",
  "Ética profissional",
  "Trabalhar sob pressão",
  "Produtivo",
] as const;

const hardSkills = ["Aptidão com programação", "Exatas", "Inglês"] as const;

const tools = ["Trello", "Pacote Office", "Google NotebookLM", "Google Colab", "Blender"] as const;

const about = [
  "Tenho interesse em desenvolvimento web, programação e Internet das Coisas (IoT).",
  "Estou desenvolvendo minhas habilidades em programação.",
  "Tenho interesse em desenvolvimento de sites e aplicações web.",
  "Gosto de trabalhar com projetos práticos e resolver problemas por meio da tecnologia.",
  "Meu objetivo é continuar evoluindo como desenvolvedor e construir projetos cada vez melhores, principalmente na parte técnica.",
] as const;

const facts = [
  ["idade", "17 anos (2009)"],
  ["de", "Mogi das Cruzes, SP"],
  ["estudando", "tecnologia e desenvolvimento de sistemas"],
  ["interesse", "desenvolvimento web, programação e IoT"],
] as const;

const contacts = [
  ["E-mail", "mailto:gu1203.doman@gmail.com"],
  ["GitHub", "https://github.com/Donadei1203"],
  ["LinkedIn", "https://www.linkedin.com/in/gustavo-d-8083053b0"],
] as const;

const marquee = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Python", "SQL", "MySQL", "PostgreSQL", "Vite", "Express", "Angular", "Arduino", "IoT"];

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

function Meter({ level }: { level: number }) {
  return (
    <span className="meter" role="img" aria-label={`nível ${level} de 5`}>
      {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= level ? "on" : ""} />)}
    </span>
  );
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
              <text className="fill-current font-mono text-[9px] uppercase tracking-[0.3em]"><textPath href="#c">web · dados · iot · código · </textPath></text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl text-primary">✦</span>
          </div>
          <p className="anim-up flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" /> Disponível para projetos · Mogi das Cruzes, BR
          </p>
          <h1 className="mt-8 text-[13vw] font-medium leading-[0.9] tracking-tighter sm:text-8xl lg:text-[9rem]">
            <span className="line"><span className="d1">Gustavo</span></span>
            <span className="line"><span className="d2 text-muted-foreground">Donadei<span className="text-primary">.</span></span></span>
          </h1>
          <div className="anim-up d4 mt-10 grid gap-8 border-t pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="font-mono text-xs text-primary">estudante de tecnologia e desenvolvimento de sistemas</p>
              <p className="mt-3 max-w-md text-lg text-muted-foreground">
                Gosto de resolver problemas: interfaces claras no navegador, dados bem organizados por trás e, quando dá, um dispositivo conectado no meio.
              </p>
            </div>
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
          <div className="reveal">
            <p className="font-mono text-xs text-muted-foreground">(01) Sobre mim</p>
            <dl className="mt-8 border-t pt-6">
              {facts.map(([k, v]) => (
                <div key={k} className="border-b py-3 last:border-b-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{k}</dt>
                  <dd className="mt-1 text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="reveal text-2xl leading-snug sm:text-4xl">
              Tenho <span className="text-primary">17 anos</span> e sou de <span className="text-primary">Mogi das Cruzes</span>. Desde criança tenho contato com tecnologia — <span className="text-primary">computadores, celulares e videogames</span> — e hoje gosto de solucionar problemas com minha habilidade com programação.
            </p>
            <ul className="reveal mt-12 border-t">
              {about.map((line, i) => (
                <li key={line} className="about-row flex gap-4 border-b py-4">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <p className="text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base">{line}</p>
                </li>
              ))}
            </ul>
            <div className="reveal mt-12 grid grid-cols-3 gap-6 border-t pt-6">
              {[["17", "anos"], ["13", "tecnologias"], ["3", "projetos"]].map(([v, l]) => (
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

          <p className="reveal tier">Mais habilidades <span className="font-mono text-xs">{strong.length}</span></p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {strong.map(([name, desc, lvl], i) => (
              <div key={name} className="tech reveal bg-background p-6" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                  <Meter level={lvl} />
                </div>
                <h3 className="mt-10 text-xl font-medium">{name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          <p className="reveal tier mt-16">Menos habilidades <span className="font-mono text-xs">{learning.length}</span></p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {learning.map(([name, desc, lvl]) => (
              <div key={name} className="tech reveal rounded-lg border border-dashed bg-background p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">{name}</h3>
                  <Meter level={lvl} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 border-t pt-6">
            <p className="tier">Conhecimento</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {known.map((k) => <span key={k} className="tag">{k}</span>)}
            </div>
          </div>
        </section>

        <section id="habilidades" className="py-24">
          <div className="reveal mb-10 flex items-end justify-between">
            <h2 className="text-4xl font-medium tracking-tight sm:text-6xl">Habilidades</h2>
            <p className="font-mono text-xs text-muted-foreground">(04)</p>
          </div>

          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="reveal tier">Soft skills <span className="font-mono text-xs">{softSkills.length}</span></p>
              <ul className="reveal mt-6 border-t">
                {softSkills.map((s, i) => (
                  <li key={s} className="skill-row flex items-center gap-4 border-b py-4">
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-base sm:text-lg">{s}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="reveal tier">Hard skills <span className="font-mono text-xs">{hardSkills.length + 1}</span></p>
              <div className="reveal mt-6 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
                {hardSkills.map((h, i) => (
                  <div key={h} className="tech bg-background p-5">
                    <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                    <h3 className="mt-8 text-lg font-medium">{h}</h3>
                  </div>
                ))}
                <div className="tech bg-background p-5 sm:col-span-3">
                  <p className="font-mono text-xs text-muted-foreground">softwares</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tools.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer id="contato" className="border-t pt-24">
          <p className="reveal font-mono text-xs text-muted-foreground">(05) Contato</p>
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
