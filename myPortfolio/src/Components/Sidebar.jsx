import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import { profile } from "../data";

export default function Sidebar() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  const contacts = [
    [FaEnvelope, profile.email, `mailto:${profile.email}`],
    [FaPhone, profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
    [FaLocationDot, profile.location],
  ];
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-panel pb-8 text-center lg:sticky lg:top-24">
      <div className="h-24 bg-line" />
      <div className="mx-auto -mt-14 size-28 rounded-full border-4 border-panel bg-bg">
        {profile.photo ? <img src={profile.photo} alt={profile.name} className="size-full rounded-full object-cover" />
          : <div className="grid size-full place-items-center rounded-full text-3xl font-bold">{initials}</div>}
      </div>
      <h1 className="mt-5 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2 text-accent">Full-stack developer</p>
      <ul className="mx-6 mt-6 space-y-3 border-t border-line pt-6 text-left text-sm">
        {contacts.filter(([, value]) => value).map(([Icon, value, href]) => (
          <li key={value} className="flex items-center gap-3">
            <Icon className="shrink-0 text-accent" />
            {href ? <a href={href} className="min-w-0 break-all">{value}</a> : <span>{value}</span>}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-3 text-xl">
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
      </div>
      <a className="btn btn-main mt-5" href={profile.resume} download>Download resume</a>
    </aside>
  );
}
