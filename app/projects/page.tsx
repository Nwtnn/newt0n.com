import Link from "next/link";
import projects from "@/content/projects.json";
import { Tags } from "@/components/ui";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (<div className="py-16">
    <h1 className="mb-10 text-4xl font-semibold tracking-tight">Projects</h1>
    <div className="space-y-5">
      {projects.map(p => <Link key={p.slug} href={`/projects/${p.slug}`} className="block card block p-5">
        <h3 className="mb-2 font-medium">{p.title}</h3><p className="mb-4 text-sm text-muted">{p.summary}</p><Tags items={p.tags} /></Link>)}
    </div>
  </div>);
}
