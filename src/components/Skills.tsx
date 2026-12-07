import { hardSkills, softSkills, tools } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

export function Skills() {
  return (
    <section id="habilidades" className="py-24">
      <SectionTitle title="Habilidades" n="04" />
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
  );
}
