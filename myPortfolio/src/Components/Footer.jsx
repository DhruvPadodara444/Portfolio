import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap justify-between gap-3 py-8 text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-5">
          <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
