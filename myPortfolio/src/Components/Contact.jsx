import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const fields = [["name", "Name", "text"], ["email", "Email", "email"], ["message", "Message"]];

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("https://getform.io/f/raeqjora", data);
      toast.success("Your message has been sent");
      reset();
    } catch {
      toast.error("Message not sent. Please try again or reach me on LinkedIn.");
    }
  };

  return (
    <section>
      <div className="max-w-xl space-y-8">
        <div>
          <h2 className="title">Contact</h2>
          <p className="mt-4 text-lg text-muted">Have a role or a project in mind? Send me a message.</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {fields.map(([id, label, type]) => (
            <label key={id} className="block font-medium">
              {label}
              {type ? <input type={type} className="field" {...register(id, { required: true })} />
                : <textarea rows="5" className="field" {...register(id, { required: true })} />}
              {errors[id] && <span className="text-sm text-rose-300">Please enter your {id}.</span>}
            </label>
          ))}
          <button className="btn btn-main disabled:opacity-60" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
