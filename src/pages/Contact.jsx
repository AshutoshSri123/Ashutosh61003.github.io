import React, { useState } from "react";
import { Loader2, SendHorizontal } from "lucide-react";

const email = "ashu.61003@gmail.com";
const subject = "Portfolio website inquiry";
const contacts = [
  { label: "Email", logo: "gmail", href: `mailto:${email}` },
  { label: "LinkedIn", logo: "linkedin", href: "https://www.linkedin.com/in/ashutosh-srivastava-892433226/" },
  { label: "GitHub", logo: "github", href: "https://github.com/AshutoshSri123" },
  { label: "X", logo: "x", href: "https://x.com/_Ashutosh_Sri_" },
  { label: "Instagram", logo: "instagram", href: "https://www.instagram.com/ashutoshsrivastava.me/" },
];

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [draft, setDraft] = useState("");
  const [emailDraft, setEmailDraft] = useState("");
  const hasMessage = draft.trim().length > 0;
  const sending = status === "sending";
  const sent = status === "sent";
  const SendIcon = sending ? Loader2 : SendHorizontal;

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
    setEmailDraft(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} <${replyTo}>`)}`);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email: replyTo, message, _subject: subject }),
      });
      const result = await response.json();
      if (String(result.success) === "false" && /needs activation/i.test(result.message)) {
        setStatus("activation");
        return;
      }
      if (!response.ok || String(result.success) !== "true") throw new Error("Unable to send message");
      form.reset();
      setDraft("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="portfolio-stack contact-page">
      <form className="portfolio-form" aria-labelledby="page-title" onSubmit={sendMessage} onInput={() => { if (sent) setStatus("idle"); }}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <div className="message-field">
          <label htmlFor="contact-message">Message</label>
          <div className="message-box">
            <textarea id="contact-message" name="message" rows={4} value={draft} onChange={event => setDraft(event.target.value)} required />
            <button
              type="submit"
              className="message-send"
              data-status={status}
              disabled={sending || sent || !hasMessage}
              aria-label={sending ? "Sending message" : sent ? "Message sent" : "Send message"}
            >
              {sent ? (
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12 9 17 20 6" pathLength="1" />
                </svg>
              ) : <SendIcon size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <p role="status">
          {status === "empty" && "Enter your name, email address, and message."}
          {status === "sent" && "Message sent."}
          {status === "activation" && "This contact form is awaiting email activation. "}
          {status === "error" && "The contact form couldn’t send your message. "}
          {(status === "activation" || status === "error") && <a href={emailDraft}>Open your message in email</a>}
        </p>
      </form>
      <ul className="contact-links" aria-label="Contact links">
        {contacts.map(({ label, logo, href }) => (
          <li key={logo}>
            <a href={href} target={logo === "gmail" ? undefined : "_blank"} rel="noreferrer">
              <img src={`/images/contact/${logo}.svg`} width="22" height="22" alt="" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
