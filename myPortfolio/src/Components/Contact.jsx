import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaEnvelope, FaLinkedin } from "react-icons/fa6";
import { profile } from "../data";

const fields = [["name", "Name", "text"], ["email", "Email", "email"], ["message", "Message"]];

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const onSubmit = async (data) => {
    try { await axios.post("https://getform.io/f/raeqjora", data); toast.success("Your message has been sent"); reset(); }
    catch { toast.error("Message not sent. Please try again or reach me on LinkedIn."); }
  };
  return (
    <section>
      <p className="section-kicker">GET IN TOUCH</p>
      <h2 className="title">Let's connect<span className="title-period">.</span></h2>
      <p className="contact-intro">Have an entry-level opportunity, a project idea, or want to discuss web development? Send me a message.</p>
      <div className="contact-layout">
        <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
          {fields.map(([id, label, type]) => <label key={id} className="contact-label">{label}{type ? <input type={type} placeholder={label === "Name" ? "Your name" : "you@example.com"} className="field" {...register(id, { required: true, ...(type === "email" ? { pattern: /^\S+@\S+\.\S+$/ } : {}) })} /> : <textarea rows="5" placeholder="Tell me a little about your message..." className="field resize-y" {...register(id, { required: true })} />}{errors[id] && <span className="field-error">{id === "email" ? "Enter a valid email address." : `Please enter your ${id}.`}</span>}</label>)}
          <button className="btn btn-main" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</button>
        </form>
        <aside className="contact-direct"><h3>Prefer email?</h3><p>You can also reach me directly through email or LinkedIn.</p><a href={`mailto:${profile.email}`}><FaEnvelope />{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin />LinkedIn profile</a></aside>
      </div>
      <style>{`.section-kicker{margin-bottom:10px;color:#54e0c1;font-size:10px;font-weight:700;letter-spacing:.17em}.title-period{color:#54e0c1}.contact-intro{max-width:600px;margin-top:15px;color:#9aabb7;font-size:14px;line-height:1.8}.contact-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(180px,1fr);gap:25px;margin-top:30px}.contact-form{display:grid;gap:17px}.contact-label{font-size:12px;font-weight:600}.field-error{display:block;margin-top:6px;color:#ff9e9e;font-size:11px}.contact-direct{align-self:start;padding:20px;border:1px solid #294253;border-radius:16px;background:rgba(16,31,43,.6)}.contact-direct h3{font:600 17px 'Space Grotesk'}.contact-direct p{margin-top:8px;color:#91a4b1;font-size:12px;line-height:1.7}.contact-direct a{display:flex;align-items:center;gap:9px;margin-top:17px;color:#a9bac4;font-size:11px;overflow-wrap:anywhere}.contact-direct a svg{flex:none;color:#54e0c1}.contact-direct a:hover{color:#54e0c1}@media(max-width:640px){.contact-layout{grid-template-columns:1fr}}`}</style>
    </section>
  );
}
