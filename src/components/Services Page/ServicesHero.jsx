export default function ServicesHero() {
  return (
    <header className="flex min-h-128 items-center bg-[#0f1726] bg-[radial-gradient(ellipse_at_15%_110%,rgba(208,122,127,0.18),transparent_55%)] px-5 pb-16 pt-32 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw]">
      <div className="mx-auto w-full max-w-5xl">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
          <span className="size-1.5 rounded-full bg-[#d07a7f]" />
          What we do
        </p>

        <h1 className="animate-fade-up mt-6 font-serif text-[clamp(2rem,8vw,3.25rem)] font-normal leading-[1.08] tracking-tight text-[#f7f3ee] [animation-delay:200ms]">
          One team, from <em className="text-[#e2a9ad]">drawing</em> to doorstep
        </h1>

        <p className="animate-fade-up mt-5 max-w-2xl text-base leading-relaxed text-white/55 [animation-delay:400ms] md:text-md">
          We provide comprehensive construction services, including architectural planning and drawings, building design and 3D visualization, complete construction solutions, and residential and commercial projects. Our services also cover project management and supervision, interior and exterior finishing, turnkey project execution, and final inspection to ensure quality and seamless project handover.
        </p>
      </div>
    </header>
  );
}
