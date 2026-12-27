import Link from "next/link";
import projects from "@/content/projects.json";
import { site, about, skills, learning, research, articles, publications, background, experience, writeups, queue } from "@/content/site";
import { posts } from "@/content/posts";
import { Section, Tags } from "@/components/ui";
const links = [["GitHub", site.github], ["LinkedIn", site.linkedin], ["Email", `mailto:${site.email}`]];
const Links = () => <ul className="flex flex-wrap gap-5 text-sm">{links.map(([n, h]) => <li key={n}><a className="underline underline-offset-4" href={h}>{n}</a></li>)}</ul>;
export default function Home() {
  return (<>
    <div className="pt-16 pb-10 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{site.name}</h1>
    </div>
    <section id="about" aria-label="About" className="max-w-2xl space-y-5 pb-16">
      {about.map(p => <p key={p}>{p}</p>)}
    </section>
    <Section id="blog" title="Blog">
      {[...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(p => <article key={p.date + p.title}>
        <time dateTime={p.date} className="font-mono text-xs text-muted">{p.date}</time>
        <h3 className="font-medium">{p.title}</h3><p className="text-muted">{p.body[0]}</p></article>)}
      <Link href="/blog" className="underline">All posts</Link>
    </Section>
    <Section id="projects" title="Projects">
      {projects.slice(0, 2).map(p => <Link key={p.slug} href={`/projects/${p.slug}`} className="block card block p-5">
        <h3 className="mb-2 font-medium">{p.title}</h3><p className="mb-4 text-sm text-muted">{p.summary}</p><Tags items={p.tags} /></Link>)}
      <Link href="/projects" className="underline">All projects</Link>
    </Section>
    <Section id="experience" title="Experience">
      {experience.map(e => <div key={e.org}><h3 className="font-medium">{e.role}</h3><p className="text-sm text-muted">{e.org} · {e.date}</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-muted">{e.points.map(x => <li key={x}>{x}</li>)}</ul></div>)}
    </Section>
    <Section id="education" title="Education">
      <h3 className="font-medium">Tribhuvan University, Nepal</h3>
      <p className="text-muted">BSc Computer Science and Information Technology, final year.</p>
    </Section>
    <Section id="learning" title="Certifications and learning">
      {learning.map(c => <div key={c.title}><h3 className="font-medium">{c.title}</h3><p className="text-sm text-muted">{c.by} · {c.status}</p>{c.link && <a href={c.link}>View certificate</a>}</div>)}
    </Section>
    <Section id="skills" title="Skills">
      <p className="text-sm text-muted">Technologies and concepts I’m working with. Listing one doesn’t mean expertise.</p>
      {skills.map(([k, v]) => <div key={k}><h3 className="mb-2 font-medium">{k}</h3><Tags items={v} /></div>)}
    </Section>
    <Section id="queue" title="Study queue">
      {queue.map(([t, d]) => <div key={t}><h3 className="font-medium">{t}</h3><p className="text-sm text-muted">{d}</p></div>)}
    </Section>
    <Section id="research" title="Research and writing">
      <p>Areas I want to explore:</p><Tags items={research} />
      {[...publications, ...articles].map(a => <a key={a.href} href={a.href} className="block">{a.title}</a>)}
      {publications.length + articles.length === 0 && <p className="text-sm text-muted">Write-ups and research notes will appear here as I finish them.</p>}
    </Section>
    <Section id="background" title="Beyond security"><p>I also build games. My Unity work covers C# architecture, raycast physics and ballistics.</p>
      <Tags items={background} /></Section>
    <Section id="labs" title="Lab notes">
      <h3 className="font-medium">Hack The Box, Starting Point</h3>
      <ul className="grid gap-3 sm:grid-cols-2">{writeups.slice(0, 2).map(([n, t]) => <li key={n} className="card p-4"><h3 className="font-mono text-sm">{n}</h3><p className="text-sm text-muted">{t}</p></li>)}</ul>
      <Link href="/labs" className="underline">All lab notes</Link>
    </Section>
    <Section id="contact" title="Contact">
      <Links />
    </Section>
  </>);
}
