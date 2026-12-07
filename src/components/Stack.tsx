import { known, learning, strong } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

function Meter({ level }: { level: number }) {
  return (
    <span className="meter" role="img" aria-label={`nível ${level} de 5`}>
      {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= level ? "on" : ""} />)}
    </span>
  );
}

export function Stack() {
  return (
    <section id="tecnologias" className="py-24">
      <SectionTitle title="Stack" n="03" />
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
  );
}
