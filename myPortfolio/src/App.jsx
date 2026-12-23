import { useEffect } from "react";
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import { profile } from "./data";
import Sidebar from "./Components/Sidebar";

function Home() {
  return (
    <section className="py-6 md:py-14">
      <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
        I build <span className="text-accent">full-stack web apps</span> with the MERN stack.
      </h2>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        I’m looking for an entry-level role building reliable, responsive web applications.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-main" to="/projects">View my projects</Link>
        <Link className="btn" to="/about">About me</Link>
      </div>
    </section>
  );
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

const pages = [["/", "Home", Home], ["/about", "About", About], ["/projects", "Projects", Projects], ["/resume", "Resume", Resume], ["/contact", "Contact", Contact]];

export default function App() {
  return (
    <HashRouter>
      <ScrollTop />
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <nav className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-2 px-4 py-4">
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? "font-semibold text-accent" : "text-muted hover:text-ink")}>{label}</NavLink>
          ))}
        </nav>
      </header>
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-8 lg:grid-cols-[18rem_1fr]">
        <Sidebar />
        <main className="min-w-0 lg:py-4">
          <Routes>
            {pages.map(([to, , Page]) => <Route key={to} path={to} element={<Page />} />)}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
      <Toaster />
    </HashRouter>
  );
}
