import { nav } from "../data/portfolio";

export function Header() {
  return (
    <header className="anim-down sticky top-0 z-50 -mx-5 flex items-center justify-between border-b bg-background/80 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
      <a href="/#inicio" className="font-mono text-sm">gustavo<span className="text-primary">.</span>dev</a>
      <nav className="flex gap-5 text-sm text-muted-foreground sm:gap-8">
        {nav.map(([l, h]) => (
          <a key={h} href={h} className="nav-link hidden transition-colors hover:text-foreground sm:inline">{l}</a>
        ))}
        <a href="/#contato" className="text-primary sm:hidden">Contato</a>
      </nav>
    </header>
  );
}
