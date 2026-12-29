import { useState, type FormEvent } from "react";
import { profile } from "../data";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio message from ${form.name || "a visitor"}`
  )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("_honey")) return; // spam trap
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
          _replyto: form.email,
          _template: "table",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error("failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <h1>Contact</h1>
      <p className="mt-4 text-muted">
        Have a question, feedback or an opportunity for a beginner? Send me a message. I read everything and reply as soon as I can.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_260px]">
        <form onSubmit={onSubmit} className="card space-y-5">
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" className="field" required value={form.name} onChange={update("name")} autoComplete="name" />
          </div>
          <div>
            <label className="label" htmlFor="email">Your email</label>
            <input id="email" type="email" className="field" required value={form.email} onChange={update("email")} autoComplete="email" />
          </div>
          <div>
            <label className="label" htmlFor="message">Message</label>
            <textarea id="message" rows={6} className="field" required minLength={10} value={form.message} onChange={update("message")} />
          </div>
          {/* honeypot */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "sent" && (
              <span role="status" className="text-sm text-green-800">Thanks! Your message has been sent.</span>
            )}
          </div>

          {status === "error" && (
            <p role="alert" className="text-sm text-red-800">
              Couldn't send right now. You can{" "}
              <a className="link" href={mailtoHref}>open it in your email app</a> or write to {profile.email}.
            </p>
          )}
        </form>

        <aside className="space-y-6 text-[15px]">
          <div>
            <h3>Email</h3>
            <a className="link break-all" href={`mailto:${profile.email}`}>
              reached my Email ↗
            </a>
          </div>
          <div>
            <h3>GitHub</h3>
            <a className="link break-all" href={profile.github} target="_blank" rel="noreferrer">     view my Github profile ↗</a>
          </div>
          <div>
            <h3>LeetCode</h3>
            <a className="link break-all" href={profile.leetcode} target="_blank" rel="noreferrer">  view my LeetCode profile ↗</a>
        
          </div>
         <div>
    <h3>My Learning</h3>
    <a
      className="link break-all"
      href="https://coursera.org/verify/83SOTFVZLF43"
      target="_blank"
      rel="noopener noreferrer"
    >
      View My Coursera Certificate ↗
    </a>
  </div>

        </aside>



{/*         
<aside className="space-y-6 text-[15px]">
  <div>
    <h3>Email</h3>
    <a
      className="link break-all"
      href={`mailto:${profile.email}`}
    >
      {profile.email}
    </a>
  </div>

  <div>
    <h3>GitHub</h3>
    <a
      className="link break-all"
      href={profile.github}
      target="_blank"
      rel="noreferrer"
    >
      {profile.github.replace("https://", "")}
    </a>
  </div>

  <div>
    <h3>LeetCode</h3>
    <a
      className="link break-all"
      href={profile.leetcode}
      target="_blank"
      rel="noreferrer"
    >
      {profile.leetcode.replace("https://", "")}
    </a>
  </div>

  <div>
    <h3>My Learning</h3>
    <a
      className="link break-all"
      href="https://coursera.org/verify/83SOTFVZLF43"
      target="_blank"
      rel="noopener noreferrer"
    >
      View My Coursera Certificate ↗
    </a>
  </div>
</aside> */}

      </div>
    </div>
  );
}
