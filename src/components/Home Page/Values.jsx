import { Clock, Gem, Leaf, Lightbulb, Scale, Smile, Star, TrendingUp } from "lucide-react";
import Reveal from "../Reveal";

const values = [
  [Clock, "Timeliness", "We plan carefully and keep buyers updated."],
  [Gem, "Quality", "We use sound materials and check the work."],
  [Smile, "Satisfaction", "We listen to clients at every stage."],
  [TrendingUp, "Value", "We build spaces designed to stay useful."],
  [Lightbulb, "Innovation", "We adopt better tools and ideas."],
  [Scale, "Integrity", "We deal honestly and explain terms clearly."],
  [Leaf, "Sustainability", "We reduce waste and save energy where possible."],
  [Star, "Excellence", "We pay attention to the small details."],
];

const delays = ["delay-0", "delay-150", "delay-300", "delay-500"];

export default function Values() {
  return (
    <section className="flex min-h-svh flex-col justify-center bg-stone-100 px-5 pb-12 pt-24 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw] lg:pt-28">
      <div className="mx-auto w-full max-w-5xl">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            Our values
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-[#151d30] lg:text-[2.5rem]">
            Values we <em className="text-[#b96368]">work by</em>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
            Eight promises that guide every project.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([Icon, title, text], i) => (
            <Reveal key={title} className={delays[i % 4]}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#cd7b80]/30 hover:shadow-xl hover:shadow-slate-900/10">
                <span className="grid size-10 place-items-center rounded-xl bg-[#cd7b80]/10 text-[#b96368]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-[#151d30]">{title}</h3>
                <p className="mt-1 text-[13px] leading-6 text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}