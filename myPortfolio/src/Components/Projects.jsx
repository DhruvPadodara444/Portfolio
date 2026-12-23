import { useState } from "react";
import { FaBriefcase, FaTicket, FaFilm, FaBook, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { projects } from "../data";

const covers = {
  JobConnect: [FaBriefcase, "from-slate-700 to-slate-600"],
  "Movie Ticket Booking System": [FaTicket, "from-stone-700 to-stone-600"],
  "Movie & TV Show Explorer": [FaFilm, "from-zinc-700 to-zinc-600"],
  "Book Recommendation System": [FaBook, "from-gray-700 to-gray-600"],
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <section>
      <h2 className="title">Projects</h2>
      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...new Set(projects.map((p) => p.type))].map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`btn py-2 text-sm ${filter === f ? "border-accent text-accent" : ""}`}>{f}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-6">
        {projects.filter((p) => filter === "All" || p.type === filter).map((p) => {
          const [Icon, colors] = covers[p.name] ?? [FaBriefcase, "from-slate-700 to-slate-500"];
          return (
            <article key={p.name} className="card group grid overflow-hidden p-0 transition-colors hover:border-accent md:grid-cols-[2fr_3fr]">
              <div className={`flex min-h-48 items-center justify-center bg-linear-to-br p-6 ${colors}`}>
                <div className="w-full max-w-64 overflow-hidden rounded-xl bg-bg shadow-2xl transition-transform group-hover:-translate-y-1">
                  <div className="flex gap-1.5 border-b border-line p-2.5">
                    {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line" />)}
                  </div>
                  {p.image ? <img src={p.image} alt={`${p.name} screenshot`} className="aspect-video w-full object-cover" />
                    : <div className="grid aspect-video place-items-center"><Icon className="text-5xl text-accent" /></div>}
                </div>
              </div>
              <div className="p-6">
                {p.badge && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-bg">{p.badge}</span>}
                <h3 className="mt-2 text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
                  {p.points.map((x) => <li key={x}>{x}</li>)}
                </ul>
                {p.role && <p className="mt-3 text-sm font-semibold">{p.role}</p>}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-xs">{s}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3 text-sm">
                  {p.live && <a className="btn btn-main inline-flex items-center gap-2 py-2" href={p.live} target="_blank" rel="noreferrer">Live demo <FaArrowUpRightFromSquare /></a>}
                  {p.code && <a className="btn py-2" href={p.code} target="_blank" rel="noreferrer">Source code</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
