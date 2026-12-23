import { FaReact, FaNodeJs, FaDatabase, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaPython, FaDesktop, FaServer } from "react-icons/fa6";
import { SiExpress, SiMongodb } from "react-icons/si";

const work = [
  [FaDesktop, "Frontend development", "Responsive, accessible interfaces using React.js, JavaScript, HTML, and CSS."],
  [FaServer, "Backend development", "REST API development and server-side application logic with Node.js and Express."],
  [FaDatabase, "Database integration", "Working with MongoDB to model, store, and retrieve application data."],
];
const tools = [[FaHtml5, "HTML5"], [FaCss3Alt, "CSS3"], [FaJs, "JavaScript"], [FaReact, "React.js"], [FaNodeJs, "Node.js"], [SiExpress, "Express.js"], [SiMongodb, "MongoDB"], [FaGitAlt, "Git"], [FaGithub, "GitHub"], [FaPython, "Python"]];

export default function About() {
  return (
    <section>
      <p className="section-kicker">A LITTLE ABOUT ME</p>
      <h2 className="title">About me<span className="title-period">.</span></h2>
      <div className="about-copy">
        <p>I'm Dhruv, a Computer Engineering graduate and aspiring Full Stack Developer interested in building modern, responsive, and user-friendly web applications. I have completed a 6-month MERN Stack internship, where I strengthened my understanding of frontend and backend development.</p>
        <p>I work with JavaScript, React.js, Node.js, Express.js, and MongoDB. My projects include a Movie Ticket Booking System with user authentication, movie management, seat selection, payment verification, and separate user and admin interfaces.</p>
        <p>I'm currently focused on improving my JavaScript and React fundamentals, developing reliable backend features, and preparing to contribute as a junior React.js or MERN Stack Developer.</p>
      </div>
      <h3 className="subheading">What I work on</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {work.map(([Icon, name, text]) => <div key={name} className="card service-card"><span className="service-icon"><Icon /></span><h4>{name}</h4><p>{text}</p></div>)}
      </div>
      <h3 className="subheading">Technologies</h3>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tools.map(([Icon, name]) => <li key={name} className="tech-card"><Icon /><span>{name}</span></li>)}
      </ul>
      <style>{`.section-kicker{margin-bottom:10px;color:#54e0c1;font-size:10px;font-weight:700;letter-spacing:.17em}.title-period{color:#54e0c1}.about-copy{max-width:760px;margin-top:24px;color:#9aabb7;font-size:15px;line-height:1.9}.about-copy p+p{margin-top:14px}.subheading{margin-top:38px;font:600 20px 'Space Grotesk'}.service-card{padding:20px}.service-icon{display:grid;width:42px;height:42px;place-items:center;border:1px solid #315064;border-radius:12px;color:#54e0c1;font-size:20px}.service-card h4{margin-top:17px;font-weight:700}.service-card p{margin-top:8px;color:#91a4b1;font-size:12px;line-height:1.7}.tech-card{display:flex;min-height:78px;flex-direction:column;align-items:center;justify-content:center;gap:9px;border:1px solid #233746;border-radius:14px;background:rgba(16,31,43,.65);color:#9aabb7;font-size:11px}.tech-card svg{font-size:22px;color:#54e0c1}.tech-card:hover{border-color:#54e0c1;color:#edf5f8}`}</style>
    </section>
  );
}
