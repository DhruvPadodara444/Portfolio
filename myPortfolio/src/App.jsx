import { useEffect } from "react";
// import { HashRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
// import { ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";


import { HashRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import { profile } from "./data";
import Sidebar from "./Components/Sidebar";

function Home() {
  return (
    <section className="home-page">
      <div className="eyebrow"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
      <p className="home-kicker">Hello, I'm {profile.name.split(" ")[0]} <span aria-hidden="true">✦</span></p>
      <h2 className="home-title">I build thoughtful<br /><span>web experiences.</span></h2>
      <p className="home-copy">A React.js and MERN Stack Developer focused on creating responsive interfaces, useful features, and full-stack applications that solve practical problems.</p>
      <div className="home-actions">
        <Link className="btn btn-main" to="/projects">Explore projects <ArrowUpRight size={17} /></Link>
        <Link className="btn btn-quiet" to="/contact">Let's connect</Link>
      </div>
      <div className="home-bottom">
        <div className="home-stat"><strong>6 months</strong><span>MERN Stack internship</span></div>
        <div className="home-stat"><strong>Full stack</strong><span>React · Node · MongoDB</span></div>
        <div className="home-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
      <div className="home-note"><Sparkles size={16} /> Currently strengthening my JavaScript, React, and backend development skills.</div>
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
      <div className="site-shell">
        <header className="site-header">
          <Link to="/" className="brand-mark" aria-label="Go to home"><span>D</span><i>.</i></Link>
          <nav className="site-nav" aria-label="Main navigation">
            {pages.map(([to, label]) => <NavLink key={to} to={to} end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}
          </nav>
          <Link to="/contact" className="header-cta">Contact <ArrowUpRight size={15} /></Link>
        </header>
        <div className="page-layout">
          <Sidebar />
          <main className="main-panel">
            <Routes>
              {pages.map(([to, , Page]) => <Route key={to} path={to} element={<Page />} />)}
              <Route path="*" element={<Home />} />
            </Routes>
            <footer className="site-footer">© {new Date().getFullYear()} {profile.name}. Built with React.</footer>
          </main>
        </div>
      </div>
      <Toaster position="top-right" toastOptions={{ style: { background: "#14212c", color: "#edf6fb", border: "1px solid #263d4b" } }} />
    </HashRouter>
  );
}
