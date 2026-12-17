import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";

export function PostcardView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");
    try {
      const res = await fetch(portfolioData.contact.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: "Portfolio Postcard Message",
          message: message.trim()
        })
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto rounded-2xl border-2 border-[#D2C2AE] bg-[#FCF7EE] p-6 text-[#1E222B] shadow-2xl sm:p-8 dark:border-[#39425B] dark:bg-[#1D2231] dark:text-[#F3F1EC]">
      {/* Postcard Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-black/15 pb-3 dark:border-white/15">
        <div>
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#C86D44] dark:text-[#E8B85C]">
            AIR MAIL · POSTCARD
          </span>
          <h2 className="text-xl font-bold">Send a Note to {portfolioData.profile.name}</h2>
        </div>
        <span className="font-mono-code text-xs text-[#5B6270] dark:text-[#A3AAB8]">
          KTM — NEPAL
        </span>
      </div>

      {/* Split Postcard Layout */}
      <form onSubmit={handleSubmit} className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-12">
        {/* Left: Handwritten Message Area */}
        <div className="flex flex-col justify-between space-y-4 md:col-span-7 md:border-r md:border-dashed md:border-black/15 md:pr-6 dark:md:border-white/15">
          <p className="text-xs leading-relaxed text-[#5B6270] dark:text-[#A3AAB8]">
            {portfolioData.contact.note}
          </p>

          <div className="space-y-3">
            <div>
              <label htmlFor="pc-name" className="font-mono-code mb-1 block text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
                From (Name)
              </label>
              <input
                id="pc-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border-b border-black/20 bg-transparent py-1.5 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/20 dark:focus:border-[#E8B85C]"
              />
            </div>

            <div>
              <label htmlFor="pc-email" className="font-mono-code mb-1 block text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
                Reply Email
              </label>
              <input
                id="pc-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full border-b border-black/20 bg-transparent py-1.5 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/20 dark:focus:border-[#E8B85C]"
              />
            </div>

            <div>
              <label htmlFor="pc-msg" className="font-mono-code mb-1 block text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
                Message
              </label>
              <textarea
                id="pc-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write about an internship, role, or project..."
                className="w-full resize-none rounded-lg border border-black/15 bg-white/50 p-2.5 text-sm focus:border-[#C86D44] focus:outline-none dark:border-white/15 dark:bg-black/20 dark:focus:border-[#E8B85C]"
              />
            </div>

            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              aria-hidden="true"
            />
          </div>

          {status === "error" && (
            <p className="text-xs text-red-500">
              Could not send right now — email {portfolioData.contact.email} directly.
            </p>
          )}
        </div>

        {/* Right: Clickable Postage Stamp + Address Block */}
        <div className="flex flex-col justify-between gap-5 md:col-span-5">
          {/* Interactive Postage Stamp (Submit Button) */}
          <div className="flex items-start justify-end">
            <div className="relative">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative flex h-24 w-24 flex-col items-center justify-center rounded-sm border-2 border-dashed border-[#C86D44] bg-[#C86D44] p-2 text-center text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 cursor-pointer dark:border-[#E8B85C] dark:bg-[#E8B85C] dark:text-[#151822]"
              >
                <span className="font-mono-code text-[9px] uppercase tracking-widest opacity-85">
                  CLICK STAMP
                </span>
                <span className="mt-1 text-sm font-bold">
                  {status === "sending" ? "SENDING" : "SEND"}
                </span>
                <span className="font-mono-code mt-1 text-[9px] opacity-80">NP · 2026</span>
              </button>

              {/* Animated Postmark Cancel Overlay on Success */}
              {status === "sent" && (
                <motion.div
                  initial={{ scale: 1.5, opacity: 0, rotate: -22 }}
                  animate={{ scale: 1, opacity: 1, rotate: -14 }}
                  className="pointer-events-none absolute -left-10 top-6 flex items-center gap-1 rounded-full border-2 border-[#375E4C] bg-[#DCFCE7]/95 px-3 py-1 text-xs font-bold text-[#1B4332] shadow-md"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  POSTMARKED!
                </motion.div>
              )}
            </div>
          </div>

          {/* Recipient Address Lines */}
          <div className="space-y-2.5 text-xs">
            <div className="border-b border-black/15 pb-2 dark:border-white/15">
              <span className="font-mono-code text-[10px] uppercase text-[#5B6270] dark:text-[#A3AAB8]">
                Direct Channels
              </span>
            </div>

            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="flex items-center gap-2 hover:text-[#C86D44] dark:hover:text-[#E8B85C]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#C86D44] dark:text-[#E8B85C]" />
              <span className="truncate font-medium">{portfolioData.contact.email}</span>
            </a>

            <a
              href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 hover:text-[#C86D44] dark:hover:text-[#E8B85C]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C86D44] dark:text-[#E8B85C]" />
              <span className="font-medium">{portfolioData.contact.phone}</span>
            </a>

            <div className="flex items-center gap-2 text-[#5B6270] dark:text-[#A3AAB8]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C86D44] dark:text-[#E8B85C]" />
              <span>{portfolioData.contact.location}</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {portfolioData.contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-black/12 px-2.5 py-1 text-[11px] font-medium transition hover:border-[#C86D44] dark:border-white/15 dark:hover:border-[#E8B85C]"
                >
                  <span>{s.label}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
