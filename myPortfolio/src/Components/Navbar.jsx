import { profile } from "../data";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/95">
      <nav className="wrap flex flex-wrap items-center justify-between gap-2 py-4">
        <a href="#top" className="text-lg font-extrabold">{profile.name.split(" ")[0]}</a>
        <div className="flex gap-5 text-muted">
          {["Projects", "About", "Contact"].map((t) => (
            <a key={t} href={`#${t.toLowerCase()}`} className="hover:text-accent">{t}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
