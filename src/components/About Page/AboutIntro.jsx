import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { media } from "../../data/content";
import Reveal from "../Reveal";

const button =
  "inline-flex h-11 items-center gap-2.5 rounded-full border pl-5 pr-1.5 text-sm font-bold transition-colors duration-300";

export default function AboutIntro() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#f9f6f1] px-5 py-12 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
        <Reveal from="-translate-x-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            Who we are
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-[#151d30] lg:text-[2.5rem]">
            Turning your ideas into 
            <em className="text-[#b96368]"> reality</em>
          </h2>

          <div className="mt-4 max-w-md space-y-3 text-sm leading-relaxed text-slate-500">
            <p>
              At Tamerron Construction, we manage every stage of the
              construction journey with professionalism, precision, and
              dedication. Our goal is to make the entire process smooth,
              transparent, and hassle-free for our clients.
            </p>
            <p>
              Whether it's a residential, commercial, or large-scale development
              project, we bring together thoughtful design, quality workmanship,
              reliable project management, and attention to detail to deliver
              results that stand the test of time.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              to="/project"
              className={`${button} border-[#151d30] bg-[#151d30] text-white hover:bg-[#26304a]`}
            >
              Our Projects
              <span className="grid size-8 place-items-center rounded-full bg-white/15">
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </Link>
            <Link
              to="/contact"
              className={`${button} border-slate-300 text-[#151d30] hover:bg-white`}
            >
              Contact us
              <span className="grid size-8 place-items-center rounded-full bg-slate-200/70 text-[#b96368]">
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </span>
            </Link>
          </div>
        </Reveal>

        <Reveal from="translate-x-10" className="relative">
          <div className="rounded-3xl border border-slate-200 bg-[#f0ede9] p-1.5">
            <img
              src={media.reality}
              alt="Construction site"
              loading="lazy"
              className="h-60 w-full rounded-[1.1rem] object-cover md:h-80"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
