import { writeups } from "@/content/site";
export const metadata = { title: "Lab notes" };
export default function Labs() {
  return (<div className="py-16">
    <h1 className="mb-10 text-4xl font-semibold tracking-tight">Lab notes</h1>
    <div className="space-y-5">
      <h3 className="font-medium">Hack The Box, Starting Point</h3>
      <ul className="grid gap-3 sm:grid-cols-2">{writeups.map(([n, t]) => <li key={n} className="card p-4"><h3 className="font-mono text-sm">{n}</h3><p className="text-sm text-muted">{t}</p></li>)}</ul>
      <a href="https://app.hackthebox.com/users/3135772" className="underline">Hack The Box profile</a>
    </div>
  </div>);
}
