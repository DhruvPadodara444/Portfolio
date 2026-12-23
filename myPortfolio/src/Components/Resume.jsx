import { education, skills } from "../data";

export default function Resume() {
  return (
    <section>
      <p className="section-kicker">BACKGROUND & TOOLKIT</p>
      <h2 className="title">Education & skills<span className="title-period">.</span></h2>
      <h3 className="subheading">Education</h3>
      <ol className="timeline mt-5">
        {education.map((e) => <li key={e.title}><span className="timeline-dot" /><p className="font-semibold">{e.title}</p><p className="mt-1 text-sm text-muted">{e.place}</p><p className="mt-2 text-xs font-semibold text-accent">{e.years}</p></li>)}
      </ol>
      <h3 className="subheading">Technical skills</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {Object.entries(skills).map(([k, v]) => <div key={k} className="card"><h4 className="font-semibold">{k}</h4><ul className="mt-3 flex flex-wrap gap-2">{v.split(", ").map((s) => <li key={s} className="skill-chip">{s}</li>)}</ul></div>)}
      </div>
      <style>{`.section-kicker{margin-bottom:10px;color:#54e0c1;font-size:10px;font-weight:700;letter-spacing:.17em}.title-period{color:#54e0c1}.subheading{margin-top:38px;font:600 20px 'Space Grotesk'}.timeline{display:grid;gap:27px;border-left:1px solid #315064;margin-left:7px;padding-left:25px}.timeline li{position:relative}.timeline-dot{position:absolute;left:-31px;top:5px;width:11px;height:11px;border:2px solid #54e0c1;border-radius:50%;background:#10202b;box-shadow:0 0 0 5px rgba(84,224,193,.08)}.skill-chip{border:1px solid #294253;border-radius:999px;padding:6px 11px;color:#a9bac4;font-size:11px}`}</style>
    </section>
  );
}
