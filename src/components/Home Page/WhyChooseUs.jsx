import { Link } from "react-router";
import {
  ArrowUpRight,
  CalendarClock,
  ClipboardCheck,
  Eye,
  Wallet,
} from "lucide-react";
import Reveal from "../Reveal";

const reasons = [
  [
    ClipboardCheck,
    "Clear estimates",
    "You get a written, itemised cost before work begins.",
  ],
  [Eye, "Open progress", "We share regular photo updates from your site."],
  [
    CalendarClock,
    "Agreed timelines",
    "We set stage-by-stage dates with you and keep you informed.",
  ],
  [Wallet, "Stage payments", "You pay in steps linked to the work completed."],
];

const delays = ["delay-0", "delay-150", "delay-300", "delay-500"];

export default function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-[#fafafa] px-5 py-12 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            Why choose us
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-[#151d30] lg:text-[2.5rem]">
            Promises you can <em className="text-[#b96368]">check</em>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
            At Tamerron Construction, we manage every stage of the construction journey with professionalism, precision, and dedication.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex h-11 items-center gap-2.5 rounded-full bg-[#151d30] pl-5 pr-1.5 text-sm font-bold text-white transition-colors hover:bg-[#26304a]"
          >
            Talk to our team
            <span className="grid size-8 place-items-center rounded-full bg-white/15">
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </span>
          </Link>
        </Reveal>

        <div className="grid gap-3">
          {reasons.map(([Icon, title, text], i) => (
            <Reveal key={title} from="translate-x-10" className={delays[i]}>
              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#cd7b80]/30 hover:shadow-xl hover:shadow-slate-900/10 md:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#cd7b80]/10 text-[#b96368]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#151d30]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-6 text-slate-500">
                    {text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
