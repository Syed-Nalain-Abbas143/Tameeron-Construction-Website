import Reveal from "../Reveal";

const cards = [
  [
    "/health.jpg",
    "Health & Safety",
    "We aim to keep every site safe, with proper protective gear, clear instructions and regular checks. Safety comes before speed.",
  ],
  [
    "/quality.jpg",
    "Quality Control",
    "We check materials and workmanship at each stage, so problems are found early and fixed before the next step begins.",
  ],
  [
    "/environment.webp",
    "Environment",
    "We plan material orders carefully, reduce waste and keep our sites clean and considerate of neighbours.",
  ],
  [
    "/training.jpg",
    "Training",
    "We brief our workers before each new task and encourage them to build their skills and speak up about risks.",
  ],
];

export default function Commitments() {
  return (
    <section className="bg-[#f5f2f7] px-5 py-12 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto max-w-5xl space-y-5">
        <Reveal className="pb-3 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            What we stand for
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-[#151d30] lg:text-[2.5rem]">
            Our <em className="text-[#b96368]">commitments</em>
          </h2>
        </Reveal>
        {cards.map(([image, title, text], i) => (
          <Reveal key={title}>
            <article className="grid gap-3 md:grid-cols-2">
              <img
                src={image}
                alt={title}
                loading="lazy"
                className={`h-56 w-full object-cover md:h-full md:min-h-80 ${i % 2 ? "md:order-2" : ""}`}
              />
              <div className="flex flex-col justify-center bg-white px-6 py-8 lg:px-12">
                <h2 className="font-serif text-3xl font-semibold  text-[#151d30]">
                  {title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
