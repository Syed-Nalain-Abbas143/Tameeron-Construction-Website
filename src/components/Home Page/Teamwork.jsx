import Reveal from "../Reveal";

const photos = [
  ["/planning.jpg", "Planning"],
  ["/workers.webp", "Design"],
  ["/workers2.jpeg", "On site"],
  ["/quality.jpg", "Quality checks"],
  ["/greystructure.jpg", "Handover"],
];

const delays = ["delay-0", "delay-100", "delay-200", "delay-300", "delay-500"];

export default function Teamwork() {
  return (
    <section className="bg-white px-5 py-14 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw] md:py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="size-1.5 rounded-full bg-[#cd7b80]" />
            Our team
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-[#151d30] lg:text-[2.5rem]">
            Success through <em className="text-[#b96368]">teamwork</em>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-500">
            Good buildings come from people working together. Our planners,
            designers and builders stay in step from the first sketch to handover.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {photos.map(([src, title], i) => (
            <Reveal
              key={src}
              className={`${delays[i]} ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`}
            >
              <figure className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
                <div className="overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={src}
                    alt={title}
                    loading="lazy"
                    className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                      i === 4 ? "h-48 lg:h-64" : "h-48 lg:h-64"
                    }`}
                  />
                </div>
                <figcaption className="px-2 py-2.5 text-sm font-semibold text-[#151d30]">
                  {title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}