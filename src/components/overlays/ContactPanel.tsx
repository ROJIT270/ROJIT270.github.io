import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Mail, Send } from "lucide-react";
import type { PortfolioConfig } from "../../types/portfolio";

interface ContactPanelProps {
  contact: PortfolioConfig["contact"];
}

export function ContactPanel({ contact }: ContactPanelProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) return;

    setStatus("sending");
    try {
      const res = await fetch(contact.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim()
        })
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-[#343A46] dark:text-[#D1D5DF]">
        {contact.note}
      </p>

      {/* Direct Email + Socials */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href={`mailto:${contact.email}`}
          className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#F4EFE6]/80 p-3.5 transition hover:border-[#C86D44] dark:border-white/10 dark:bg-[#232834] dark:hover:border-[#E8B85C]"
        >
          <Mail className="h-4 w-4 shrink-0 text-[#C86D44] dark:text-[#E8B85C]" />
          <div className="min-w-0">
            <div className="font-mono-code text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
              Email
            </div>
            <div className="truncate text-xs font-semibold">{contact.email}</div>
          </div>
        </a>

        {contact.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-black/10 bg-white/75 p-3.5 transition hover:border-[#C86D44] dark:border-white/10 dark:bg-[#232834]/85 dark:hover:border-[#E8B85C]"
          >
            <div>
              <div className="font-mono-code text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
                {s.label}
              </div>
              <div className="text-xs font-semibold">{s.handle}</div>
            </div>
            <ExternalLink className="h-3.5 w-3.5 text-[#5B6270] dark:text-[#A3AAB8]" />
          </a>
        ))}
      </div>

      {/* Message Form */}
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-black/8 bg-white/75 p-5 dark:border-white/10 dark:bg-[#232834]/85">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="font-mono-code mb-1 block text-[11px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-black/12 bg-transparent px-3 py-2 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/12 dark:focus:border-[#E8B85C]"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="font-mono-code mb-1 block text-[11px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-black/12 bg-transparent px-3 py-2 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/12 dark:focus:border-[#E8B85C]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="font-mono-code mb-1 block text-[11px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Internship opportunity or collaboration"
            className="w-full rounded-lg border border-black/12 bg-transparent px-3 py-2 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/12 dark:focus:border-[#E8B85C]"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="font-mono-code mb-1 block text-[11px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about the role or idea..."
            className="w-full resize-y rounded-lg border border-black/12 bg-transparent px-3 py-2 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/12 dark:focus:border-[#E8B85C]"
          />
        </div>

        {/* Anti-spam honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-xs" aria-live="polite">
            {status === "sent" && (
              <span className="inline-flex items-center gap-1.5 font-medium text-[#375E4C] dark:text-[#86C4A8]">
                <CheckCircle2 className="h-4 w-4" />
                Message sent! I'll reply soon.
              </span>
            )}
            {status === "error" && (
              <span className="text-red-500">
                Could not send right now — please email {contact.email} directly.
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C86D44] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60 cursor-pointer dark:bg-[#E8B85C] dark:text-[#181A20]"
          >
            <Send className="h-4 w-4" />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}
