import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  ["How do I start a project with you?", "Contact us or book a visit. We'll discuss your plot, needs and budget, then explain the next steps."],
  ["Do you provide a written estimate?", "Yes. You receive an itemised estimate before any work begins."],
  ["How long does construction take?", "It depends on the size and design. We agree on a timeline with you before starting."],
  ["How are payments made?", "You pay in stages linked to the work completed."],
  ["Can I visit the site during construction?", "Yes. Arrange a time with us so we can show you around safely."],
];

export default function Faq() {
  return (
    <section className="bg-white px-5 py-14 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            FAQ
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#151d30] lg:text-[2.5rem]">
            Common <em className="text-[#b96368]">questions</em>
          </h2>
        </Reveal>

        <Reveal className="mt-8 space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} name="faq" className="group rounded-2xl border border-slate-200 bg-white transition-shadow open:shadow-lg hover:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold text-[#151d30] [&::-webkit-details-marker]:hidden">
                {question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#cd7b80]/10 text-[#b96368]">
                  <Plus aria-hidden="true" className="size-4 transition-transform duration-300 group-open:rotate-45" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-7 text-slate-500">{answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}