import { profile } from "../data";

export default function Home() {
  return (
    <section id="top" className="wrap flex flex-col-reverse items-start justify-between gap-10 py-20 md:flex-row md:items-center md:py-32">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">{profile.name}</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted">
          Full-stack developer working with the MERN stack. I’m in my final year of B.Tech Computer Engineering and looking for my first developer role.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-main" href="#projects">View projects</a>
          {profile.resume ? <a className="btn" href={profile.resume} download>Download resume</a>
            : <a className="btn" href="#contact">Contact me</a>}
        </div>
      </div>
      {profile.photo && <img src={profile.photo} alt={profile.name} className="size-48 rounded-2xl object-cover md:size-72" />}
    </section>
  );
}
