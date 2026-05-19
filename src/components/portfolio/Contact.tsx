import { Mail, Linkedin, Github, MapPin, ArrowUpRight, Rocket } from "lucide-react";
import worldMap from "@/assets/world-map-glow.jpg";

const channels = [
  { icon: Mail, label: "Email", value: "ydushsanyal@gmail.com", href: "mailto:ydushsanyal@gmail.com" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "ydush-sanyal",
    href: "https://www.linkedin.com/in/ydush-sanyal-b93532252",
  },
  { icon: Github, label: "GitHub", value: "ydushsanyal-gif", href: "https://github.com/ydushsanyal-gif" },
  { icon: MapPin, label: "Location", value: "Chandigarh, India", href: "#" },
];

const Contact = () => (
  <section id="contact" className="relative overflow-hidden py-28">
    <div className="scroll-layer pointer-events-none absolute inset-0 -z-10">
      <img src={worldMap} alt="" aria-hidden loading="lazy" width={1920} height={960} className="h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
    </div>

    <div className="container mx-auto px-6">
      <div className="glass-strong neon-border relative overflow-hidden rounded-[2rem] p-10 md:p-16">
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />

        <div className="grid gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-primary">// 05 · OPEN A CHANNEL</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Let&apos;s build <span className="text-gradient-orange">scalable systems</span> together
              <span className="ml-3 inline-flex translate-y-1 items-center text-primary">
                <Rocket className="h-[0.7em] w-[0.7em]" strokeWidth={2.5} />
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Open to junior cloud, DevOps and SRE roles, paid internships, freelance infra projects
              and any conversation that starts with &ldquo;we need someone to take care of the cloud&rdquo;.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:ydushsanyal@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-orange px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                Send a message
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/ydushsanyal-gif"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" /> View GitHub
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="grid gap-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="glass group flex items-center justify-between gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-glow-soft"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-navy text-primary ring-1 ring-primary/30">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{c.label}</div>
                      <div className="font-mono text-sm text-foreground">{c.value}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* footer strip */}
      <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-8 text-[10px] uppercase tracking-[0.32em] text-muted-foreground md:flex-row">
        <span>© 2026 · Ydush Sanyal</span>
        <span className="font-mono">region: ap-south-1 · status: <span className="text-primary">all systems nominal</span></span>
        <span>Cloud Quarterly · Issue 01</span>
      </footer>
    </div>
  </section>
);

export default Contact;