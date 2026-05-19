import SectionHeader from "./SectionHeader";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const Experience = () => (
  <section id="experience" className="container mx-auto px-6 py-28">
    <SectionHeader
      index="04 / TIMELINE"
      kicker="Experience & Education"
      title={<>Where the <span className="text-gradient-orange">muscle</span> was built.</>}
      lede="Hands-on internship work, paired with a CS foundation that anchors the cloud thinking."
    />

    <div className="grid gap-6 md:grid-cols-2">
      {/* Experience */}
      <article className="glass relative overflow-hidden rounded-3xl p-8 md:p-10">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
        <header className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-orange/20 text-primary ring-1 ring-primary/30">
            <Briefcase className="h-5 w-5" />
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            <Calendar className="h-3 w-3" /> 6-month Internship
          </span>
        </header>
        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">Cloud / DevOps Intern</h3>
        <div className="mt-1 text-sm uppercase tracking-[0.2em] text-primary">TechCadd · Mohali</div>

        <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Hands-on with AWS core services — provisioning EC2, configuring VPC and IAM, and wiring up S3-backed workflows.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Built containerised workloads with Docker and assisted with deployment automation and basic CI/CD flows.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Real-world problem solving on Linux servers — log triage, networking debug, and operational hygiene.
          </li>
        </ul>
      </article>

      {/* Education */}
      <article className="glass relative overflow-hidden rounded-3xl p-8 md:p-10">
        <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        <header className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-orange/20 text-primary ring-1 ring-primary/30">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">EDU-01</span>
        </header>
        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">BTech · Computer Science</h3>
        <div className="mt-1 text-sm uppercase tracking-[0.2em] text-primary">Himachal Pradesh Technical University · Hamirpur</div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Foundations in operating systems, computer networks, databases and distributed systems —
          the textbook layer beneath every cloud diagram I draw today.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border/60 pt-6">
          {[
            { k: "Degree", v: "B.Tech" },
            { k: "Major", v: "CSE" },
            { k: "Region", v: "HP, IN" },
          ].map((m) => (
            <div key={m.k}>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{m.k}</div>
              <div className="mt-1 font-display text-base text-foreground">{m.v}</div>
            </div>
          ))}
        </div>
      </article>
    </div>
  </section>
);

export default Experience;