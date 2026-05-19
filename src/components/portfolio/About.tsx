import SectionHeader from "./SectionHeader";
import { Sparkles, Layers, Compass } from "lucide-react";

const tenets = [
  {
    icon: Sparkles,
    title: "Cloud-first thinking",
    body: "I see problems as systems — region, blast radius, recovery, cost. Every decision is an architecture decision.",
  },
  {
    icon: Layers,
    title: "Infrastructure mindset",
    body: "From VPC layout to CI/CD pipelines, I design for resilience, observability, and clean handoff.",
  },
  {
    icon: Compass,
    title: "Always shipping, always learning",
    body: "Fresher energy with senior intent — relentless iteration on AWS, Linux, Docker and the modern DevOps loop.",
  },
];

const About = () => (
  <section id="about" className="container mx-auto px-6 py-28">
    <SectionHeader
      index="01 / OPERATOR"
      kicker="About"
      title={<>The engineer behind <span className="text-gradient-orange">the dashboard</span>.</>}
      lede="A fresher cloud engineer with an infrastructure-first mindset and a 6-month internship under the belt."
    />

    <div className="grid gap-8 md:grid-cols-12">
      <article className="glass relative overflow-hidden rounded-3xl p-8 md:col-span-7 md:p-12">
        <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
        <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-primary">// editorial</p>
        <p className="mt-6 font-display text-2xl leading-snug text-foreground md:text-3xl">
          &ldquo;The cloud isn&apos;t a destination — it&apos;s a discipline. I build systems that
          scale predictably, fail gracefully, and recover quietly.&rdquo;
        </p>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
          I&apos;m a BTech CSE graduate from Himachal Pradesh Technical University, currently focused on
          AWS infrastructure, container workflows, and the operational craft of DevOps. My internship at
          TechCadd Mohali grounded me in real-world deployment, monitoring, and the messy art of keeping
          services healthy.
        </p>
        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border/60 pt-6">
          {[
            { k: "Base", v: "Chandigarh" },
            { k: "Focus", v: "AWS · DevOps" },
            { k: "Mode", v: "Fresher · Open" },
          ].map((m) => (
            <div key={m.k}>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{m.k}</div>
              <div className="mt-1 font-display text-base text-foreground">{m.v}</div>
            </div>
          ))}
        </div>
      </article>

      <div className="grid gap-4 md:col-span-5">
        {tenets.map((t) => (
          <div key={t.title} className="glass group rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-glow-soft">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-orange/20 text-primary ring-1 ring-primary/30">
                <t.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;