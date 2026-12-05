import React, { useState } from "react";
import { Plus } from "lucide-react";

const email = "ashu.61003@gmail.com";
const contacts = [
  { label: "Email", text: email, href: `mailto:${email}` },
  { label: "LinkedIn", text: "Ashutosh Srivastava", href: "https://www.linkedin.com/in/ashutosh-srivastava-892433226/" },
  { label: "GitHub", text: "AshutoshSri123", href: "https://github.com/AshutoshSri123" },
];

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  async function sendMessage(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const replyTo = fields.get("email").trim();
    const message = fields.get("message").trim();
    if (!name || !replyTo || !message) {
      setStatus("empty");
      return;
    }
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email: replyTo, message, _subject: "Portfolio website inquiry" }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error("Unable to send message");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="portfolio-stack contact-page">
      <dl className="portfolio-index">
        {contacts.map(({ label, text, href }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><a href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer">{text}</a></dd>
          </div>
        ))}
      </dl>
      <details className="portfolio-detail">
        <summary><strong>Send a message</strong><Plus size={18} strokeWidth={1.5} aria-hidden="true" /></summary>
        <form className="portfolio-form portfolio-detail-body" onSubmit={sendMessage}>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows={4} required /></label>
          <button type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
          <p role="status">
            {status === "empty" && "Enter your name, email address, and message."}
            {status === "sent" && "Message sent."}
            {status === "error" && "I couldn’t receive your message. Please try again or email me directly."}
          </p>
        </form>
      </details>
    </div>
  );
}
