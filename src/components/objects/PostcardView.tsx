import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useScene } from "../../context/SceneContext";
import { portfolioData } from "../../data/portfolioData";

export function PostcardView() {
  const { isDark } = useScene();
  const prefersReduced = useReducedMotion();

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
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, y: 110, rotateZ: -7, rotateX: 28, scale: 0.84 }
      }
      animate={{ opacity: 1, y: 0, rotateZ: 0, rotateX: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "center bottom" }}
      className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#161938] bg-[#2D1F2E] shadow-[0_30px_90px_rgba(0,0,0,0.72)]"
    >
      {/* Painted Vintage Anime Airmail Postcard (Visible on BOTH Mobile & PC) */}
      <img
        src="./assets/obj-postcard.jpg"
        alt="Hand-painted vintage airmail postcard resting on wooden study desk"
        draggable={false}
        style={{
          filter: isDark ? "brightness(0.96) contrast(1.03)" : "brightness(1.05) saturate(0.95)"
        }}
        className="pointer-events-none absolute inset-0 h-full w-full object-fill"
      />

      {/* Animated Craft Envelope Sliding Away on Open */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: "115%", opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-[12%] bottom-0 z-30 flex h-[64%] items-center justify-center rounded-t-xl border-2 border-[#4A3728] bg-gradient-to-b from-[#D9BC96] to-[#B8936C] shadow-2xl"
        >
          <span className="font-mono-code rounded-full border border-[#4A3728]/40 bg-[#FAF2E4]/85 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#4A3728]">
            OPENING AIR MAIL...
          </span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="h-full w-full text-[#1F253E]">
        {/* Left Correspondence Half */}
        <div className="absolute left-[18.2%] top-[15.5%] flex h-[69%] w-[29.8%] flex-col justify-between space-y-2 overflow-y-auto pr-1">
          <div>
            <span className="font-mono-code text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#C44958]">
              PAR AVION · POSTCARD
            </span>
            <h2 className="text-sm font-extrabold text-[#1A2138] lg:text-lg">
              Write to {portfolioData.profile.name}
            </h2>
            <p className="mt-0.5 text-[10.5px] leading-snug text-[#4E5A7B]">
              {portfolioData.contact.note}
            </p>
          </div>

          <div className="space-y-1.5">
            <div>
              <label
                htmlFor="pc-name"
                className="font-mono-code block text-[9px] font-bold uppercase tracking-wider text-[#5A6482]"
              >
                From (Name)
              </label>
              <input
                id="pc-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border-b border-[#5A4C3E]/35 bg-transparent py-1 text-xs font-medium text-[#1A2138] placeholder:text-[#7D756C] focus:border-[#C44958] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="pc-email"
                className="font-mono-code block text-[9px] font-bold uppercase tracking-wider text-[#5A6482]"
              >
                Reply Email
              </label>
              <input
                id="pc-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full border-b border-[#5A4C3E]/35 bg-transparent py-1 text-xs font-medium text-[#1A2138] placeholder:text-[#7D756C] focus:border-[#C44958] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="pc-msg"
                className="font-mono-code block text-[9px] font-bold uppercase tracking-wider text-[#5A6482]"
              >
                Message
              </label>
              <textarea
                id="pc-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Internships, roles, or collaborations..."
                className="mt-0.5 w-full resize-none rounded border border-[#5A4C3E]/25 bg-[#FFFDF8]/75 p-1.5 text-xs text-[#1A2138] placeholder:text-[#7D756C] focus:border-[#C44958] focus:outline-none"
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
            <p className="text-[10.5px] font-semibold text-[#C44958]">
              Failed to send — email {portfolioData.contact.email} directly.
            </p>
          )}
        </div>

        {/* Clickable Postage Stamp Directly Inside the Painted Dotted Box */}
        <div className="absolute left-[70.4%] top-[18.3%] h-[20.2%] w-[9.4%]">
          <button
            type="submit"
            disabled={status === "sending"}
            className="flex h-full w-full flex-col items-center justify-between rounded-[2px] border-2 border-dashed border-[#FFF8EC] bg-gradient-to-br from-[#D95568] to-[#9E3548] p-1.5 text-center text-white shadow-md transition hover:scale-105 hover:brightness-110 disabled:opacity-60 cursor-pointer"
          >
            <span className="font-mono-code text-[8px] font-bold tracking-widest opacity-90">
              STAMP
            </span>
            <span className="text-xs font-extrabold tracking-wider lg:text-sm">
              {status === "sending" ? "..." : "SEND"}
            </span>
            <span className="font-mono-code text-[8px] opacity-85">KTM 26</span>
          </button>

          {status === "sent" && (
            <motion.div
              initial={{ scale: 1.8, opacity: 0, rotate: -26 }}
              animate={{ scale: 1, opacity: 1, rotate: -14 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="pointer-events-none absolute -left-24 top-4 flex items-center gap-1 rounded-full border-2 border-[#235F50] bg-[#E8FAF3]/95 px-2.5 py-1 text-[11px] font-extrabold text-[#19473C] shadow-lg"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              POSTMARKED
            </motion.div>
          )}
        </div>

        {/* Right Address Block */}
        <div className="absolute left-[52.5%] top-[43.5%] w-[28.5%] space-y-2 text-xs">
          <div className="border-b border-[#5A4C3E]/30 pb-1">
            <span className="font-mono-code text-[9px] font-bold uppercase tracking-wider text-[#5A6482]">
              Deliver To · Direct Channels
            </span>
          </div>

          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="flex items-center gap-2 border-b border-dotted border-[#5A4C3E]/30 pb-1.5 text-[11px] font-semibold text-[#1A2138] hover:text-[#C44958]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#C44958]" />
            <span className="truncate">{portfolioData.contact.email}</span>
          </a>

          <a
            href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 border-b border-dotted border-[#5A4C3E]/30 pb-1.5 text-[11px] font-semibold text-[#1A2138] hover:text-[#C44958]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#C44958]" />
            <span>{portfolioData.contact.phone}</span>
          </a>

          <div className="flex items-center gap-2 border-b border-dotted border-[#5A4C3E]/30 pb-1.5 text-[11px] text-[#445070]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C44958]" />
            <span>{portfolioData.contact.location}</span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {portfolioData.contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-[#5A4C3E]/30 bg-[#FFFDF8]/80 px-2 py-0.5 text-[10px] font-semibold text-[#1E2744] transition hover:border-[#C44958] hover:text-[#C44958]"
              >
                <span>{s.label}</span>
                <ExternalLink className="h-2.5 w-2.5 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </form>
    </motion.div>
  );
}
