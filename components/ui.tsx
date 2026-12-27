export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (<section id={id} aria-labelledby={`${id}-h`} className="grid gap-6 border-t border-line py-16 md:grid-cols-[12rem_1fr]">
    <h2 id={`${id}-h`} className="font-mono text-sm text-accent">{title}</h2><div className="space-y-5">{children}</div></section>);
}
export const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">{items.map(t => <li key={t} className="rounded border border-line px-2 py-1 text-xs text-muted">{t}</li>)}</ul>);
