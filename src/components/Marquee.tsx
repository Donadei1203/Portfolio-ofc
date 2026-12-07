import { marquee } from "../data/portfolio";

export function Marquee() {
  return (
    <div className="marquee border-y py-5" aria-hidden>
      <div className="marquee-track">
        {[...marquee, ...marquee].map((t, i) => (
          <span key={i} className="mx-8 flex items-center gap-8 text-2xl font-medium text-muted-foreground">
            {t} <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
