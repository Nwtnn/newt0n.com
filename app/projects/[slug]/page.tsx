import Link from "next/link";
import projects from "@/content/projects.json";
import { Tags } from "@/components/ui";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return projects.find(p => p.slug === slug)!; };
export async function generateMetadata({ params }: Props) { const p = await find(params); return { title: p.title, description: p.summary }; }
export default async function Project({ params }: Props) {
  const p = await find(params);
  return (<article className="max-w-2xl space-y-6 py-16">
    <Link href="/projects" className="text-sm text-muted">← All projects</Link>
    <h1 className="text-4xl font-semibold tracking-tight">{p.title}</h1><Tags items={p.tags} /><p>{p.summary}</p>
    <h2 className="text-xl font-medium">Approach and concepts</h2>
    <ul className="list-disc space-y-2 pl-5 text-muted">{p.points.map(x => <li key={x}>{x}</li>)}</ul>
    {p.repo && <a href={p.repo} className="underline">GitHub repository</a>}
  </article>);
}
