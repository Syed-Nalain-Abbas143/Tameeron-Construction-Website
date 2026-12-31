export default function AboutHero() {
  return (
    <header className="flex min-h-130 items-center bg-[#0f1726] bg-[radial-gradient(ellipse_at_15%_110%,rgba(208,122,127,0.18),transparent_55%)] px-5 pb-16 pt-32 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto w-full max-w-5xl">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
          <span className="size-1.5 rounded-full bg-[#d07a7f]" />
          About us
        </p>

        <h1 className="animate-fade-up mt-6 font-serif text-[clamp(1.5rem,6vw,3rem)] font-normal leading-[1.35] lg:leading-[1.18] tracking-tight text-[#f7f3ee] [animation-delay:200ms]">
          Building Your Vision,
          <br /> From Concept to <br />
          <em className="text-[#e2a9ad]">Completion.</em>
        </h1>

        <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/55 [animation-delay:400ms] md:text-md">
          We are a full-service construction company with 29 years interest
          atonal experience providing complete project solutions, from initial
          planning and architectural drawings to innovative designs,
          construction, finishing, and final project handover.
        </p>
      </div>
    </header>
  );
}
