import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import { profile } from "../data";

export default function Sidebar() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const contacts = [
    [FaEnvelope, profile.email, `mailto:${profile.email}`],
    [FaPhone, profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
    [FaLocationDot, profile.location],
  ];
  return (
    <aside className="profile-card">
      <div className="profile-cover"><span>DEVELOPER PORTFOLIO</span></div>
      <div className="profile-avatar">{profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>{initials}</span>}</div>
      <div className="profile-content">
        <h1>{profile.name}</h1>
        <p className="profile-role">React.js / MERN Stack Developer</p>
        <p className="profile-summary">Building responsive web applications and learning by shipping practical projects.</p>
        <div className="profile-divider" />
        <ul className="profile-contacts">
          {contacts.filter(([, value]) => value).map(([Icon, value, href]) => (
            <li key={value}><span className="contact-icon"><Icon /></span>{href ? <a href={href}>{value}</a> : <span>{value}</span>}</li>
          ))}
        </ul>
        <div className="profile-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
        <a className="btn btn-main resume-download" href={profile.resume} download>Download resume</a>
      </div>
      <style>{`
        .profile-card{position:sticky;top:24px;overflow:hidden;border:1px solid rgba(91,126,145,.25);border-radius:22px;background:#101f2b;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.16)}
        .profile-cover{height:112px;display:flex;align-items:flex-start;justify-content:center;padding-top:22px;background:radial-gradient(circle at 50% 110%,rgba(84,224,193,.3),transparent 55%),linear-gradient(135deg,#173647,#102331)}
        .profile-cover span{font-size:9px;letter-spacing:.18em;color:#9bc9c3;font-weight:700}
        .profile-avatar{width:104px;height:104px;margin:-52px auto 0;display:grid;place-items:center;border:5px solid #101f2b;border-radius:50%;background:linear-gradient(145deg,#54e0c1,#246b72);color:#08131d;font:700 31px 'Space Grotesk';overflow:hidden}
        .profile-avatar img{width:100%;height:100%;object-fit:cover}
        .profile-content{padding:14px 22px 25px}.profile-content h1{font-size:21px;font-weight:700;letter-spacing:-.03em}.profile-role{margin-top:7px;color:#54e0c1;font-size:12px;font-weight:700}.profile-summary{margin-top:13px;color:#91a4b1;font-size:12px;line-height:1.7}.profile-divider{height:1px;margin:20px 0;background:#263d4b}
        .profile-contacts{display:grid;gap:13px;text-align:left}.profile-contacts li{display:flex;align-items:center;gap:10px;color:#9aabb7;font-size:11px;min-width:0}.profile-contacts li a,.profile-contacts li>span:last-child{overflow-wrap:anywhere}.profile-contacts a:hover{color:#54e0c1}.contact-icon{display:grid;flex:none;width:29px;height:29px;place-items:center;border:1px solid #294253;border-radius:9px;color:#54e0c1}
        .profile-socials{display:flex;justify-content:center;gap:10px;margin-top:22px}.profile-socials a{display:grid;width:38px;height:38px;place-items:center;border:1px solid #294253;border-radius:11px;color:#9aabb7}.profile-socials a:hover{border-color:#54e0c1;color:#54e0c1}.resume-download{width:100%;margin-top:18px;font-size:12px}
        @media(max-width:900px){.profile-card{position:relative;top:auto;display:grid;grid-template-columns:150px 1fr;text-align:left}.profile-cover{grid-row:1;grid-column:1;height:100%;min-height:100%;padding:18px 8px;writing-mode:vertical-rl;align-items:center}.profile-avatar{grid-column:1;grid-row:1;align-self:center;width:88px;height:88px;margin:0 auto;border-width:4px}.profile-content{grid-column:2;grid-row:1;padding:20px}.profile-divider{margin:14px 0}.profile-socials{justify-content:flex-start}.resume-download{max-width:220px}}
        @media(max-width:480px){.profile-card{grid-template-columns:1fr;text-align:center}.profile-cover{grid-column:1;grid-row:1;height:75px;min-height:75px;writing-mode:horizontal-tb;padding:15px}.profile-avatar{grid-column:1;grid-row:1;align-self:end;margin:0 auto -42px;transform:translateY(42px)}.profile-content{grid-column:1;grid-row:2;padding-top:55px}.profile-contacts{text-align:left}.profile-socials{justify-content:center}.resume-download{max-width:none}}
      `}</style>
    </aside>
  );
}
