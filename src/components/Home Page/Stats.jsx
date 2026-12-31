import { useEffect, useRef, useState } from "react";

const stats = [
  ["0", "Hidden Charges"],
  ["Weekly", "Progress updates"],
  ["100%", "Written cost estimates"],
  ["1:1", "Direct contact with our team"],
];

export default function Stats() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect(); // animate only once
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-stone-50 px-5 py-12 md:px-[7vw] md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 md:grid-cols-4">
        {stats.map(([value, label], i) => (
          <div
            key={label}
            style={{ transitionDelay: `${i * 150}ms` }}
            className={`border-l border-slate-200 px-4 py-4 transition-all duration-700 ease-out motion-reduce:transition-none md:px-6 ${
              show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="font-serif text-4xl text-slate-900 lg:text-5xl">
              {value}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-widest text-slate-500">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
