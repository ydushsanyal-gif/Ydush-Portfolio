import { ArrowDownRight, MapPin, Activity, Cloud } from "lucide-react";
import portrait from "@/assets/ydush-portrait.png";
import heroBg from "@/assets/hero-cloud-bg.jpg";

const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-32">
      {/* hero backdrop image */}
      <div className="scroll-layer pointer-events-none absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      <div className="container mx-auto px-6">
        {/* magazine masthead */}
        <div className="mb-10 flex items-center justify-between text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          <span>Issue 01 · Cloud Quarterly</span>
          <span className="hidden md:inline">Vol. AWS · Chandigarh Edition · 2026</span>
          <span className="font-mono text-primary">// LIVE</span>
        </div>
        <div className="magazine-rule mb-12" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: editorial copy */}
          <div className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-primary">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary" />
              Cloud · DevOps · Infrastructure
            </p>

            <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight">
              Building <span className="text-gradient-orange">Scalable</span><br />
              Cloud Systems
              <span className="ml-3 inline-flex translate-y-1 items-center text-primary">
                <Cloud className="h-[0.9em] w-[0.9em]" strokeWidth={2.5} />
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              I&apos;m <span className="text-foreground">Ydush Sanyal</span> — an AWS Cloud &amp; DevOps engineer
              shipping resilient infrastructure from Chandigarh. From <span className="text-foreground">EC2 to CI/CD</span>,
              I architect systems that scale, observe, and recover.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-orange px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                View Architecture
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="rounded-full glass px-6 py-3 text-sm uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary"
              >
                Open a Channel
              </a>
            </div>

            {/* dashboard stat strip */}
            <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "Region", v: "ap-south-1" },
                { k: "Uptime", v: "99.97%" },
                { k: "Stack", v: "AWS · Docker" },
                { k: "Status", v: "Available" },
              ].map((s) => (
                <div key={s.k} className="glass rounded-xl px-4 py-3">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{s.k}</div>
                  <div className="mt-1 font-mono text-sm text-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: portrait card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* glow ring */}
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-orange opacity-30 blur-2xl" />
              <div className="glass-strong neon-border relative overflow-hidden rounded-[2rem] p-1">
                <div className="relative overflow-hidden rounded-[1.7rem] bg-gradient-navy">
                  <img
                    src={portrait}
                    alt="Ydush Sanyal — Cloud Engineer portrait"
                    width={520}
                    height={620}
                    className="h-[440px] w-full object-cover object-top md:h-[520px]"
                  />
                  {/* HUD overlays */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-foreground">
                    <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary" />
                    Online
                  </div>
                  <div className="absolute right-4 top-4 rounded-md glass px-3 py-1 font-mono text-[10px] text-primary">
                    NODE-01
                  </div>
                  <div className="absolute inset-x-4 bottom-4 glass rounded-xl p-3">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-primary" /> Chandigarh, IN
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Activity className="h-3 w-3 text-primary" /> Throughput stable
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-3/4 rounded-full bg-gradient-orange data-line" />
                    </div>
                  </div>
                </div>
              </div>

              {/* floating mini-card */}
              <div className="absolute -left-6 bottom-10 hidden glass rounded-xl p-3 shadow-elev md:block">
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Latency</div>
                <div className="font-mono text-lg text-primary">42ms</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ticker */}
      <div className="ticker-mask mt-24 overflow-hidden border-y border-border/60 bg-background/40 py-4">
        <div className="flex w-max gap-12 whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground" style={{ animation: "ticker-scroll 40s linear infinite" }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12">
              {["AWS · EC2", "S3 · IAM · VPC", "Docker · CI/CD", "Linux · Networking", "Git · GitHub Actions", "CloudWatch · Monitoring", "Scalability · Resilience", "Infrastructure as Code"].map((t) => (
                <span key={t + k} className="inline-flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;