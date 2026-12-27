import { posts } from "@/content/posts";
export const metadata = { title: "Blog" };
export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (<div className="max-w-2xl py-16">
    <h1 className="mb-10 text-4xl font-semibold tracking-tight">Blog</h1>
    {sorted.map(p => <article key={p.date + p.title} className="space-y-3 border-t border-line py-8">
      <time dateTime={p.date} className="font-mono text-xs text-muted">{p.date}</time>
      <h3 className="text-xl font-medium">{p.title}</h3>
      {p.body.map(t => <p key={t} className="text-muted">{t}</p>)}
    </article>)}
  </div>);
}
