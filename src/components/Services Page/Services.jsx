import { Link } from "react-router";
import { ArrowUpRight, Check } from "lucide-react";

const services = [
  [
    "Drawing & designing",
    "/drawing.webp",
    "Plans that turn your idea into clear drawings before building starts.",
    ["Floor plans", "3D views", "Working drawings"],
  ],
  [
    "Grey structure",
    "/greystructure.jpg",
    "The strong base of your building, from foundation to roof.",
    ["Foundations", "Columns and slabs", "Brickwork"],
  ],
  [
    "HVAC",
    "/hvac.jpg",
    "Heating, ventilation and cooling planned to suit your space.",
    ["Cooling and heating", "Ducting", "Ventilation"],
  ],
  [
    "Renovation & reconstruction",
    "/rennovation.jpg",
    "Give an old property new life, or rebuild what no longer works.",
    ["Remodelling", "Repairs", "Rebuilding"],
  ],
  [
    "Commercial buildings",
    "/commercial.jpg",
    "Practical spaces for shops, offices and businesses.",
    ["Shops and plazas", "Offices", "Mixed use"],
  ],
  [
    "Villas & houses",
    "/villas.webp",
    "Comfortable homes built around the way your family lives.",
    ["New houses", "Villas", "Finishing"],
  ],
];

const themes = [
  "bg-[#f9f6f1] text-[#151d30]",
  "bg-[#151d30] text-white",
  "bg-[#efd9d6] text-[#151d30]",
];

export default function ServicesList() {
  return (
    <section className="bg-white px-4 pb-16 pt-28 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw] lg:pt-36">
      <div className="mx-auto max-w-5xl">
        <h1 className="animate-fade-up font-serif text-4xl tracking-tight text-[#151d30] lg:text-5xl">
          Our <em className="text-[#b96368]">services</em>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
          From the first drawing to the finished home.
        </p>

        <div className="mt-10 space-y-8">
          {services.map(([title, image, text, points], i) => (
            <article
              key={title}
              style={{ "--top": `calc(5.5rem + ${i * 8}px)` }}
              className={`grid overflow-hidden rounded-3xl border border-black/10 shadow-xl [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-(--top) md:min-h-104 md:grid-cols-2 lg:[--offset:1.5rem] ${themes[i % 3]}`}
            >
              <img
                src={image}
                alt={title}
                loading="lazy"
                className={`h-44 w-full object-cover md:h-full ${i % 2 ? "md:order-2" : ""}`}
              />
              <div className="flex flex-col justify-center p-6 lg:p-10">
                <p className="font-serif text-4xl opacity-30">0{i + 1}</p>
                <h2 className="mt-2 font-serif text-2xl lg:text-3xl">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-6 opacity-75">{text}</p>
                <ul className="mt-4 space-y-1.5">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm">
                      <Check
                        aria-hidden="true"
                        className="size-4 text-[#cd7b80]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#d07a7f] px-5 text-sm font-bold text-white hover:bg-[#bd646a]"
                >
                  Enquire now
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
