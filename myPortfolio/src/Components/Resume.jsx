import { education, skills } from "../data";

export default function Resume() {
  return (
    <section>
      <h2 className="title">Education and skills</h2>
      <h3 className="mt-8 text-xl font-semibold">Education</h3>
      <ol className="mt-5 space-y-8 border-l border-line pl-6">
        {education.map((e) => (
          <li key={e.title} className="relative">
            <span className="absolute -left-[1.9rem] top-1.5 size-3 rounded-full bg-accent" />
            <p className="font-semibold">{e.title}</p>
            <p className="text-muted">{e.place}</p>
            <p className="text-sm text-accent">{e.years}</p>
          </li>
        ))}
      </ol>
      <h3 className="mt-10 text-xl font-semibold">Skills</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {Object.entries(skills).map(([k, v]) => (
          <div key={k} className="card">
            <h4 className="font-semibold">{k}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {v.split(", ").map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
