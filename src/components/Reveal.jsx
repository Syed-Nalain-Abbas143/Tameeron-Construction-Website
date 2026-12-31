import { useEffect, useRef, useState } from "react";

export default function Reveal({ from = "translate-y-8", className = "", children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition duration-1000 ease-out motion-reduce:transition-none ${
        show ? "translate-x-0 translate-y-0 opacity-100" : `${from} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}