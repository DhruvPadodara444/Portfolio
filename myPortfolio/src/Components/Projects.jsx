import { useState } from "react";
import { FaBriefcase, FaTicket, FaFilm, FaBook, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { projects } from "../data";

const covers = {
  JobConnect: [FaBriefcase, "#173d43"],
  "Movie Ticket Booking System": [FaTicket, "#18394a"],
  "Movie & TV Show Explorer": [FaFilm, "#26334a"],
  "Book Recommendation System": [FaBook, "#263d3c"],
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <section>
      <p className="section-kicker">SELECTED WORK</p>
      <h2 className="title">Projects<span className="title-period">.</span></h2>
      <p className="projects-intro">A selection of applications I've worked on while developing my full-stack skills.</p>
      <div className="mt-6 flex flex-wrap gap-2">{["All", ...new Set(projects.map((p) => p.type))].map((f) => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`filter-chip ${filter === f ? "selected" : ""}`}>{f}</button>)}</div>
      <div className="mt-6 grid gap-5">{projects.filter((p) => filter === "All" || p.type === filter).map((p) => {
        const [Icon, background] = covers[p.name] ?? [FaBriefcase, "#173d43"];
        return <article key={p.name} className="project-card">
          <div className="project-visual" style={{ background }}><div className="project-window"><div className="window-dots"><i /><i /><i /></div>{p.image ? <img src={p.image} alt={`${p.name} screenshot`} /> : <Icon />}</div></div>
          <div className="project-content">{p.badge && <span className="project-badge">{p.badge}</span>}<p className="project-type">{p.type}</p><h3>{p.name}</h3><p className="project-description">{p.text}</p><ul className="project-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>{p.role && <p className="project-role">{p.role}</p>}<ul className="project-stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul><div className="project-links">{p.live && <a className="btn btn-main" href={p.live} target="_blank" rel="noreferrer">Live demo <FaArrowUpRightFromSquare /></a>}{p.code && <a className="btn btn-quiet" href={p.code} target="_blank" rel="noreferrer">Source code</a>}</div></div>
        </article>;
      })}</div>
      <style>{`.section-kicker{margin-bottom:10px;color:#54e0c1;font-size:10px;font-weight:700;letter-spacing:.17em}.title-period{color:#54e0c1}.projects-intro{margin-top:14px;color:#91a4b1;font-size:14px}.filter-chip{border:1px solid #294253;border-radius:999px;padding:8px 14px;color:#9aabb7;font-size:12px}.filter-chip:hover,.filter-chip.selected{border-color:#54e0c1;color:#54e0c1;background:rgba(84,224,193,.07)}.project-card{display:grid;grid-template-columns:minmax(150px,.78fr) minmax(0,1.5fr);overflow:hidden;border:1px solid #233746;border-radius:18px;background:rgba(16,31,43,.65);transition:border-color .2s}.project-card:hover{border-color:#47796f}.project-visual{display:grid;min-height:230px;place-items:center;padding:22px}.project-window{width:100%;max-width:220px;overflow:hidden;border:1px solid rgba(255,255,255,.15);border-radius:12px;background:#0a1721;box-shadow:0 16px 30px rgba(0,0,0,.25)}.window-dots{display:flex;gap:5px;padding:10px;border-bottom:1px solid #233746}.window-dots i{width:6px;height:6px;border-radius:50%;background:#59717e}.project-window>svg{display:block;width:100%;height:115px;padding:36px;color:#54e0c1;font-size:42px}.project-window img{width:100%;aspect-ratio:16/9;object-fit:cover}.project-content{padding:23px}.project-badge{display:inline-block;border:1px solid rgba(84,224,193,.35);border-radius:999px;padding:5px 9px;color:#8de6d2;font-size:10px}.project-type{margin-top:8px;color:#54e0c1;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em}.project-content h3{margin-top:5px;font:600 21px 'Space Grotesk'}.project-description{margin-top:9px;color:#9aabb7;font-size:12px;line-height:1.7}.project-points{display:grid;gap:6px;margin-top:13px;padding-left:17px;list-style:disc;color:#9aabb7;font-size:11px;line-height:1.6}.project-points li::marker{color:#54e0c1}.project-role{margin-top:12px;font-size:11px;font-weight:700}.project-stack{display:flex;flex-wrap:wrap;gap:6px;margin-top:15px}.project-stack li{border:1px solid #294253;border-radius:999px;padding:5px 9px;color:#a9bac4;font-size:10px}.project-links{display:flex;flex-wrap:wrap;gap:9px;margin-top:18px}.project-links .btn{padding:8px 12px;font-size:11px}@media(max-width:640px){.project-card{grid-template-columns:1fr}.project-visual{min-height:160px}.project-window>svg{height:90px}}`}</style>
    </section>
  );
}
