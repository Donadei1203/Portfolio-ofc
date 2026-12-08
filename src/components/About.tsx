
import { about, facts } from "../data/portfolio";
import profileImage from "../assets/fotodeperfil.jpg";

export function About() {
  return (
    <section id="sobre" className="grid gap-10 py-28 md:grid-cols-[1fr_2fr]">
      <div className="reveal">
        <p className="font-mono text-xs text-muted-foreground">
          (01) Sobre mim
        </p>

        <div className="mt-8 mb-8 flex justify-center md:justify-start">
          <div className="group relative w-48 sm:w-56">
            <div className="absolute -inset-1 rounded-2xl bg-primary/20 blur-xl transition-opacity duration-500 group-hover:bg-primary/35" />

            <img
              src={profileImage}
              alt="Foto de perfil"
              className="relative aspect-[4/5] w-full rounded-2xl border border-border object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        <dl className="border-t pt-6">
          {facts.map(([k, v]) => (
            <div key={k} className="border-b py-3 last:border-b-0">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {k}
              </dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <p className="reveal text-2xl leading-snug sm:text-4xl">
          Tenho <span className="text-primary">17 anos</span> e sou de{" "}
          <span className="text-primary">Mogi das Cruzes</span>. Desde criança
          tenho contato com tecnologia —{" "}
          <span className="text-primary">
            computadores, celulares e videogames
          </span>{" "}
          — e hoje gosto de solucionar problemas com minha habilidade com
          programação.
        </p>

        <ul className="reveal mt-12 border-t">
          {about.map((line, i) => (
            <li key={line} className="about-row flex gap-4 border-b py-4">
              <span className="font-mono text-xs text-muted-foreground">
                0{i + 1}
              </span>
              <p className="text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base">
                {line}
              </p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 grid grid-cols-3 gap-6 border-t pt-6">
          {[["17", "anos"], ["13", "tecnologias"], ["3", "projetos"]].map(
            ([v, l]) => (
              <div key={l}>
                <p className="text-3xl font-medium sm:text-5xl">{v}</p>
                <p className="mt-1 text-xs text-muted-foreground">{l}</p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
