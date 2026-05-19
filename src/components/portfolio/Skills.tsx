import SectionHeader from "./SectionHeader";
import { Server, Database, Shield, Network, Container, GitBranch, Workflow, TerminalSquare, Cloud, Ship, Hammer, Infinity as InfinityIcon } from "lucide-react";

const groups = [
  {
    label: "AWS Services",
    code: "AWS-01",
    items: [
      { icon: Server, name: "EC2", note: "Compute · scaling" },
      { icon: Database, name: "S3", note: "Object storage" },
      { icon: Shield, name: "IAM", note: "Identity · policy" },
      { icon: Network, name: "VPC", note: "Networking · subnets" },
      { icon: Cloud, name: "CloudWatch", note: "Logs · metrics" },
    ],
  },
  {
    label: "DevOps Toolchain",
    code: "OPS-02",
    items: [
      { icon: InfinityIcon, name: "DevOps", note: "Culture · automation" },
      { icon: Container, name: "Docker", note: "Containers" },
      { icon: Ship, name: "Kubernetes", note: "Orchestration" },
      { icon: Hammer, name: "Jenkins", note: "CI server" },
      { icon: GitBranch, name: "Git", note: "Version control" },
      { icon: Workflow, name: "GitHub Actions", note: "CI / CD pipelines" },
      { icon: TerminalSquare, name: "Linux", note: "Shell · ops" },
    ],
  },
  {
    label: "Foundations",
    code: "NET-03",
    items: [
      { icon: Network, name: "Networking", note: "TCP/IP · DNS" },
      { icon: TerminalSquare, name: "OS Basics", note: "Linux · Windows" },
      { icon: Shield, name: "Security", note: "Least-privilege" },
    ],
  },
];

const Skills = () => (
  <section id="skills" className="relative py-28">
    <div className="container mx-auto px-6">
      <SectionHeader
        index="02 / STACK"
        kicker="Skills"
        title={<>The <span className="text-gradient-orange">control plane</span> I operate.</>}
        lede="Tools and services I use to design, deploy and observe cloud-native systems."
      />

      <div className="space-y-10">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="mb-5 flex items-center gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-primary">{g.code}</span>
              <h3 className="font-display text-lg font-semibold uppercase tracking-[0.18em] text-foreground">{g.label}</h3>
              <div className="magazine-rule flex-1" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {g.items.map((it) => (
                <div
                  key={it.name}
                  className="glass neon-border group relative overflow-hidden rounded-2xl p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow-soft"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
                  <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-navy ring-1 ring-primary/30 text-primary">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <div className="relative mt-4 font-display text-lg font-semibold text-foreground">{it.name}</div>
                  <div className="relative mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{it.note}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;