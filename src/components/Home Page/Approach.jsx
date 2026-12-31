import Reveal from "../Reveal";

const steps = [
  ["01", "Plan & approve", "We choose the plot and complete approvals before work begins."],
  ["02", "Design", "We plan practical layouts with good light and easy movement."],
  ["03", "Build", "We construct with regular quality checks and progress updates."],
  ["04", "Hand over", "We deliver the unit and help owners settle in."],
];

const delays = ["delay-0", "delay-150", "delay-300", "delay-500"];

export default function Approach() {
  return (
    <section className="flex min-h-svh flex-col justify-center bg-white px-5 pb-12 pt-24 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw] lg:pt-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            Our approach
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-[#151d30] lg:text-[2.5rem]">
            From plan to possession
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
            Every project follows the same clear steps, from the first plot visit to handover.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, text], i) => (
            <Reveal key={number} className={delays[i]}>
              <p className="font-serif text-3xl text-[#e2a9ad]">{number}</p>
              <div className="my-3 h-px w-8 bg-slate-300" />
              <h3 className="text-sm font-semibold text-[#151d30]">{title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-slate-500">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}