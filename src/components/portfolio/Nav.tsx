import { Cloud } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Nav = () => (
  <header className="fixed inset-x-0 top-0 z-50">
    <div className="container mx-auto px-6 pt-5">
      <nav className="glass flex items-center justify-between rounded-full px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-orange shadow-glow-soft">
            <Cloud className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
          </span>
          <span>YDUSH<span className="text-primary">.</span>SANYAL</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-gradient-orange px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground shadow-glow-soft transition-transform hover:scale-[1.03]"
        >
          Hire Me
        </a>
      </nav>
    </div>
  </header>
);

export default Nav;