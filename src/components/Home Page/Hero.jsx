import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { media } from "../../data/content";

const button =
  "group inline-flex h-11 items-center gap-2.5 rounded-full border pl-5 pr-1.5 text-sm font-bold text-white transition-colors duration-300";

export default function Hero() {
  return (
    <header className="relative flex min-h-svh items-center overflow-hidden bg-[#1c1d2a] px-5 pb-12 pt-28 text-white font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw] lg:px-[15vw]">
      {media.heroImage && (
        <img
          src={media.heroImage}
          alt=""
          className="animate-hero-image absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Dark tint so the text stays readable */}
      <div className="absolute inset-0 bg-linear-to-b from-[#1c1d2a]/60 via-[#1c1d2a]/75 to-[#1c1d2a]/90" />

      <div className="relative max-w-md">
       

        <h1 className="animate-fade-up mt-5 font-serif text-[clamp(2.75rem,12vw,3.25rem)] font-normal leading-[1.1] tracking-tight text-[#f7f3ee] [animation-delay:250ms] lg:text-[clamp(3.5rem,4.4vw,5.25rem)]">
         Let's build your <em className="block text-[#a8861c]">future</em> together
        </h1>

        <p className="animate-fade-up mt-5 max-w-104 text-[15px] font-medium leading-relaxed text-white/60 [animation-delay:500ms] lg:text-lg">
          Planning a home or commercial building? Talk to TAMEERON and let's plan it step by step
        </p>

        <div className="animate-fade-up mt-8 flex flex-wrap gap-2.5 [animation-delay:800ms]">
          <Link
            to="/services"
            className={`${button} border-[#a8861c] bg-[#a8861c] hover:bg-[#bd646a]`}
          >
            Our Services
            <span className="grid size-8 place-items-center rounded-full bg-white/20">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </Link>

          <Link
            to="/contact"
            className={`${button} border-white/25 bg-white/5 hover:bg-white/15`}
          >
            Contact Us
            <span className="grid size-8 place-items-center rounded-full bg-white/10">
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}