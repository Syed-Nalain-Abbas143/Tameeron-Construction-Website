import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  // { label: "Project", to: "/project" },
  { label: "Contact", to: "/contact" },
];

const bar =
  "absolute left-0 h-0.5 w-6 rounded-full bg-white transition-all duration-300";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // Blurred over the hero, solid after it
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("main > header");
      const nav = document.querySelector("nav[aria-label='Main']");
      setSolid(
        !hero || hero.getBoundingClientRect().bottom <= nav.offsetHeight,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Lock scrolling, close with Escape or on large screens
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onChange = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const linkClass = (to) =>
    `rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors hover:bg-white/10 hover:text-white ${
      pathname === to ? "bg-white/10 text-white" : "text-gray-300"
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          solid || open
            ? "bg-[#0B1322] shadow-lg"
            : "bg-[#0B1322]/40 backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 lg:h-24 lg:px-8"
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            aria-label="Tameeron Construction home"
            className="shrink-0 -ml-3 lg:ml-0"
          >
            <img
              src="/logo.png"
              alt="Tameeron Construction"
              className="h-auto w-48 lg:w-60"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={linkClass(to)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="hidden min-h-11 items-center gap-3 rounded-full bg-[#a8861c] py-1.5 pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-[#bd646a] lg:flex"
          >
            Book a visit
            <span className="grid size-7 place-items-center rounded-full bg-white/20">
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </span>
          </Link>

          {/* Menu icon that turns into a cross */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 shrink-0 place-items-center lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`${bar} ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span className={`${bar} top-1.5 ${open ? "opacity-0" : ""}`} />
              <span
                className={`${bar} ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Menu that slides up from the bottom */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[calc(5rem+env(safe-area-inset-top))] z-40 overflow-y-auto bg-[#202125] px-5 py-6 transition-all duration-500 ease-in-out motion-reduce:transition-none lg:hidden ${
          open ? "visible translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <ul className="flex flex-col">
          {links.map(({ label, to }) => (
            <li key={to} className="border-b border-white/15">
              <Link
                to={to}
                onClick={() => setOpen(false)}
                aria-current={pathname === to ? "page" : undefined}
                className="block py-5"
              >
                <span
                  className={`font-serif text-3xl ${
                    pathname === to ? "italic text-[#e2a9ad]" : "text-[#f7f3ee]"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#a8861c] py-1.5 pl-7 pr-2 text-base font-semibold text-white transition-colors hover:bg-[#bd646a]"
          >
            Book a visit
            <span className="grid size-9 place-items-center rounded-full bg-white/20">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
