import { Eye, Target } from "lucide-react";
import Reveal from "../Reveal";

const items = [
  [Target, "Our Mission", "To provide complete, reliable, and high-quality construction solutions, turning our clients' visions into exceptional spaces through professional execution and commitment to excellence."],
  [Eye, "Our Vision", "To establish Tameeron Construction as a trusted leader in the construction industry, recognized for quality, innovation, integrity, and timely project delivery."],
];

export default function MissionVision() {
  return (
    <section className="bg-[#0f1726] px-5 py-14 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        {items.map(([Icon, title, text], i) => (
          <Reveal key={title} className={i ? "delay-200" : ""}>
           <article className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-xl hover:shadow-black/30 lg:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-[#e2a9ad]">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h2 className="mt-5 font-serif text-2xl lg:text-3xl font-normal tracking-tight text-white">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/80">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}