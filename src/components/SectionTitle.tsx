export function SectionTitle({ title, n }: { title: string; n: string }) {
  return (
    <div className="reveal mb-10 flex items-end justify-between">
      <h2 className="text-4xl font-medium tracking-tight sm:text-6xl">{title}</h2>
      <p className="font-mono text-xs text-muted-foreground">({n})</p>
    </div>
  );
}
