const services = [
  "Drawing & designing",
  "Grey structure",
  "HVAC",
  "Renovation",
  "Commercial buildings",
  "Villas & houses",
];

export default function ServicesHero() {
  return (
    <header className="relative overflow-hidden bg-[#0f1726] px-5 pb-16 pt-32 font-['Montserrat_Variable',Montserrat,sans-serif] md:px-[7vw] lg:pb-24 lg:pt-44">
      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[40px_40px]" />
      {/* Soft glow */}
      <div className="absolute -right-24 -top-24 size-96 rounded-full bg-[#d07a7f]/25 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
          <span className="size-1.5 rounded-full bg-[#d07a7f]" />
          What we do
        </p>

        <h1 className="animate-fade-up mt-5 max-w-2xl font-serif text-[clamp(2.5rem,10vw,4.5rem)] leading-[1.08] tracking-tight text-[#f7f3ee] [animation-delay:200ms]">
          One team, from <em className="text-[#e2a9ad]">drawing</em> to doorstep
        </h1>

        <p className="animate-fade-up mt-5 max-w-md text-sm leading-7 text-white/60 [animation-delay:400ms] md:text-base">
          Design, structure, cooling, renovation and complete buildings under
          one roof.
        </p>

        <ul className="animate-fade-up mt-8 flex flex-wrap gap-2 [animation-delay:600ms]">
          {services.map((name) => (
            <li
              key={name}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
