import { Link } from "react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaTiktok } from "react-icons/fa6";

const links = [["About", "/about"], ["Services", "/services"], ["Contact", "/contact"]];

// Replace with your own page links
const socials = [
  ["Facebook", "https://www.facebook.com/", FaFacebookF],
  ["TikTok", "https://www.tiktok.com/", FaTiktok],
];

export default function Footer() {
  return (
    <footer className="grid gap-10 bg-slate-900 px-[7vw] py-16 text-slate-300 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.3fr]">
      <div>
        <h3 className="font-serif text-2xl text-white">TAMEERON Construction</h3>
        <p className="mt-4 max-w-xs text-sm">A Construction company based in Islamabad.</p>
        <div className="mt-6 flex gap-3">
          {socials.map(([name, url, Icon]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="grid size-11 place-items-center rounded-full border border-white/40 transition-colors hover:border-white hover:bg-white hover:text-slate-900"
            >
              <Icon aria-hidden="true" className="size-4" />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest">Explore</h3>
        {links.map(([label, to]) => (
          <Link key={label} to={to} className="block py-1">{label}</Link>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-widest">Head office</h3>
        <p><MapPin aria-hidden="true" className="mr-2 inline size-4" />Islamabad</p>
        <p><Mail aria-hidden="true" className="mr-2 inline size-4" />ysyed2727@gmail.com</p>
        <p><Phone aria-hidden="true" className="mr-2 inline size-4" />+92 314 1222355</p>
      </div>
    </footer>
  );
}