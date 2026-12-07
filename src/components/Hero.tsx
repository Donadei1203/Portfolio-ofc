import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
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
  );
}
