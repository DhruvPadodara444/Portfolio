import { projects } from "../data";

export default function PortFolio() {
  return (
    <section id="projects" className="border-y border-line bg-white py-20">
      <div className="wrap">
        <h2 className="text-3xl font-extrabold">Projects</h2>
        <div className="mt-8 divide-y divide-line">
          {projects.map((p) => (
            <article key={p.name} className="grid gap-3 py-8 md:grid-cols-[2fr_3fr] md:gap-10">
              <div>
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="mt-2 text-sm text-accent">{p.stack}</p>
              </div>
              <div>
                <p className="leading-relaxed text-muted">{p.text}</p>
                <div className="mt-4 flex gap-5">
                  {p.live && <a className="link" href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                  {p.code && <a className="link" href={p.code} target="_blank" rel="noreferrer">Source code</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
