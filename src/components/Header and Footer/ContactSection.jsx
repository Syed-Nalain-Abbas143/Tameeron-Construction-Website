import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-slate-900 px-[7vw] py-16 text-slate-300"
    >
      <div className="grid items-center gap-10 rounded-3xl border border-white/15 bg-slate-800 p-8 md:grid-cols-2 md:p-14">
        <div>
          <span className="rounded-full border border-white/20 px-4 py-1 text-xs font-semibold tracking-widest">
            <span className="text-rose-400">●</span> START A CONVERSATION
          </span>
          <h2 className="mt-6 font-serif text-4xl text-white">
            Find your next <span className="text-rose-300">address</span>
          </h2>
        </div>

        <div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#a8861c] py-1.5 pl-7 pr-2 text-base font-semibold text-white transition-colors hover:bg-[#bd646a]"
            >
              Book a Consultation
              <span className="grid size-9 place-items-center rounded-full bg-white/20">
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </div>
          <div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="tel:+923141222355"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone aria-hidden="true" className="size-4" />
                Call us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
