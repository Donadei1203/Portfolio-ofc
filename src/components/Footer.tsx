import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contacts } from "../data/portfolio";

export function Footer() {
  return (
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
  );
}
