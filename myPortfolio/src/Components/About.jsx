import { FaReact, FaNodeJs, FaDatabase, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaPython, FaDesktop, FaServer } from "react-icons/fa6";
import { SiExpress, SiMongodb } from "react-icons/si";

const work = [
  [FaDesktop, "Frontend", "Responsive interfaces built with React."],
  [FaServer, "Backend", "REST APIs with Node.js and Express."],
  [FaDatabase, "Databases", "Data storage with MongoDB."],
];
const tools = [[FaHtml5, "HTML"], [FaCss3Alt, "CSS"], [FaJs, "JavaScript"], [FaReact, "React"], [FaNodeJs, "Node.js"],
  [SiExpress, "Express"], [SiMongodb, "MongoDB"], [FaGitAlt, "Git"], [FaPython, "Python"], [FaGithub, "GitHub"]];

export default function About() {
  return (
    <section>
      <h2 className="title">About me</h2>
      <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
        <p>Hello! I'm Dhruv, a passionate and aspiring Full Stack Developer with a strong interest in building modern, responsive, and user-friendly web applications. I have completed my B.Tech in Computer Engineering and a 6-month MERN Stack internship, where I developed my understanding of web development and practical programming concepts.</p>
        <p>I work with technologies like HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB to build full-stack web applications. I have also worked on projects like a Movie Ticket Booking System, where I explored features such as user authentication, movie management, seat selection, online payments, and admin functionality.</p>
        <p>Currently, I'm focused on strengthening my development skills, building real-world projects, and improving my problem-solving abilities. I'm eager to learn new technologies, gain practical industry experience, and contribute to a team where I can grow as a developer while building useful applications.</p>
      </div>
      <h3 className="mt-12 text-xl font-semibold">What I do</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {work.map(([Icon, name, text]) => (
          <div key={name} className="card">
            <Icon className="text-3xl text-accent" />
            <h4 className="mt-4 font-semibold">{name}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
      <h3 className="mt-10 text-xl font-semibold">Tools I use</h3>
      <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {tools.map(([Icon, name]) => (
          <li key={name} className="card flex flex-col items-center gap-2 text-sm"><Icon className="text-3xl" />{name}</li>
        ))}
      </ul>
    </section>
  );
}
