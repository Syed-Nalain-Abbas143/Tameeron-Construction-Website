import { Mail, MapPin, Phone, Send } from "lucide-react";

import Reveal from "../Reveal";

// Replace with your real numbers (country code, no + or leading 0)
const MAIN = "923141222355"; // calls and WhatsApp
const DESIGN = "923325959572"; // design and drawings

const show = (n) => `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5)}`;

const details = [
  [Phone, "Call & WhatsApp", show(MAIN), `tel:+${MAIN}`, MAIN],
  [Phone, "Design & drawings", show(DESIGN), `tel:+${DESIGN}`, DESIGN],
  [Mail, "Email", "ysyed2727@gmail.com", "mailto:ysyed2727@gmail.com"],
  [MapPin, "Office", "Islamabad"],
];

const field =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#151d30] outline-none focus:border-[#cd7b80] focus:ring-2 focus:ring-[#cd7b80]/20";

export default function ContactForm() {
  function send(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nMessage: ${d.get("message")}`;
    window.open(`https://wa.me/${MAIN}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  return (
    <section className="bg-[#f9f6f1] px-5 pb-14 pt-32 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            Contact us
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-[#151d30] lg:text-5xl">
            Let's <em className="text-[#b96368]">talk</em>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
            Tell us about your project or ask to visit us.
          </p>

          <ul className="mt-8 space-y-4">
            {details.map(([Icon, label, value, href]) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#cd7b80]/10 text-[#b96368]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-semibold text-[#151d30]">{value}</a>
                  ) : (
                    <p className="text-sm font-semibold text-[#151d30]">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <form onSubmit={send} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
            <label className="block text-sm font-semibold text-[#151d30]">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block text-sm font-semibold text-[#151d30]">
              Phone
              <input name="phone" type="tel" required autoComplete="tel" className={field} />
            </label>
            <label className="block text-sm font-semibold text-[#151d30]">
              Message
              <textarea name="message" rows="4" required className={field} />
            </label>
            <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d07a7f] text-sm font-bold text-white transition-colors hover:bg-[#bd646a]">
              Send on WhatsApp
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}