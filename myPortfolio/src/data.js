// Edit your details here. Links left as "" are hidden on the site.
export const profile = {
  name: "Dhruvkumar Padodara",
  photo: "", // put your photo in /public, then write e.g. "/me.jpg"
  email: "dhruv.padodara4@gmail.com",
  phone: "+91 92281 50683", // make this "" to hide it
  location: "Surat, Gujarat",
  resume: "/Dhruv_Resume.pdf",
  github: "https://github.com/DhruvPadodara444",
  linkedin: "https://www.linkedin.com/in/dhruv-padodara/",
};

// Add a screenshot to any project with: image: "/name.png" (file goes in /public)
export const projects = [
  { type: "Full stack", name: "JobConnect", badge: "Internship project", role: "My role: React.js frontend development",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    text: "A job portal where job seekers build profiles and apply online, and employers manage openings.",
    points: ["Job posting, application management and real-time chat", "Secure login, resume upload and notifications", "Analytics dashboard for recruiters"],
    live: "https://jobconnect-project.vercel.app", code: "" },
  { type: "Full stack", name: "Movie Ticket Booking System",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    text: "A full-stack platform for booking movie tickets, with separate user and admin interfaces.",
    points: ["Seat selection with real-time availability", "Secure REST APIs with authentication", "Payment verification workflows and admin management"],
    live: "https://movie-ticket-booking-frontend-henna.vercel.app", code: "" },
  { type: "Full stack", name: "Movie & TV Show Explorer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "TMDB API"],
    text: "Real-time movie and TV data, including cast, ratings and trailers.",
    points: ["TMDB API integration with real-time search", "Sign up and login using JWT and bcrypt", "Responsive on mobile and desktop"],
    live: "https://movies-frontend-steel-five.vercel.app", code: "" },
  { type: "Machine learning", name: "Book Recommendation System",
    stack: ["Python", "Flask", "React.js"],
    text: "A web app that suggests books to readers.",
    points: ["Collaborative and content-based filtering", "Machine learning models written in Python", "Flask REST APIs connected to a React frontend"],
    live: "", code: "" },
];

export const skills = {
  Languages: "JavaScript, HTML, CSS, Python",
  Frontend: "React.js",
  Backend: "Node.js, Express.js, REST APIs",
  Database: "MongoDB",
  Tools: "Git, GitHub",
};

export const education = [
  { title: "B.Tech in Computer Engineering", place: "Uka Tarsadia University, Bardoli", years: "2023 – 2026" },
  { title: "Diploma in Computer Engineering", place: "Jayvantrai Harrai Desai Polytechnic, Surat", years: "2020 – 2023" },
];
