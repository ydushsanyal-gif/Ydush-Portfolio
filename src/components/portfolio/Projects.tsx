import SectionHeader from "./SectionHeader";
import { ArrowUpRight, Github } from "lucide-react";
import faceImg from "@/assets/project-face-recognition.jpg";
import crmImg from "@/assets/project-crm.jpg";
import notesImg from "@/assets/project-notes-cicd.jpg";
import payrollImg from "@/assets/project-payroll.jpg";

const projects = [
  {
    code: "PROJ-001",
    title: "Smart Face Recognition Attendance System",
    desc: "Computer-vision attendance platform that detects, recognises and logs faces in real time — replacing manual roll-calls with an automated, audit-ready record.",
    tools: ["Python", "OpenCV", "Face Recognition", "Flask"],
    img: faceImg,
    href: "https://github.com/ydushsanyal-gif/Smart-face-attendance-system.git",
    span: "lg:col-span-7",
    accent: true,
  },
  {
    code: "PROJ-002",
    title: "CRM — Customer Relationship Management",
    desc: "Lightweight CRM to track leads, contacts and deal pipelines with clean dashboards and role-based access for sales teams.",
    tools: ["Web Stack", "Auth", "Dashboards"],
    img: crmImg,
    href: "https://github.com/ydushsanyal-gif/crm-project.git",
    span: "lg:col-span-5",
  },
  {
    code: "PROJ-003",
    title: "Notes App — CI/CD Pipeline with Docker",
    desc: "Containerised notes application shipped through a GitHub Actions pipeline — build, test and deploy a fresh Docker image on every push.",
    tools: ["Docker", "GitHub Actions", "CI/CD"],
    img: notesImg,
    href: "https://github.com/ydushsanyal-gif/Notes-app.git",
    span: "lg:col-span-5",
  },
  {
    code: "PROJ-004",
    title: "Payroll System",
    desc: "End-to-end payroll workflow covering employee records, salary computation, deductions and payslip generation with secure data handling.",
    tools: ["Database", "Auth", "Reports"],
    img: payrollImg,
    href: "https://github.com/ydushsanyal-gif/smart-system.git",
    span: "lg:col-span-7",
  },
];

const Projects = () => (
  <section id="projects" className="container mx-auto px-6 py-28">
    <SectionHeader
      index="03 / DEPLOYMENTS"
      kicker="Projects"
      title={<>Architectures, <span className="text-gradient-orange">shipped.</span></>}
      lede="A magazine of systems I&apos;ve designed and deployed — each one a small lesson in scaling and resilience."
    />

    <div className="grid gap-6 lg:grid-cols-12">
      {projects.map((p) => (
        <a
          key={p.code}
          href={p.href}
          target="_blank"
          rel="noreferrer"
          className={`glass group relative overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:shadow-glow-soft ${p.span}`}
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={p.img}
              alt={`${p.title} architecture diagram`}
              loading="lazy"
              width={1024}
              height={640}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
              {p.code}
            </div>
            <span
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full glass text-foreground transition-colors group-hover:text-primary"
              aria-hidden="true"
            >
              <Github className="h-4 w-4" />
            </span>
          </div>

          <div className="p-7 md:p-8">
            <div className="flex items-start justify-between gap-6">
              <h3 className="font-display text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                {p.title}
              </h3>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border/80 bg-background/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </a>
      ))}
    </div>

    <div className="mt-14 flex justify-center">
      <a
        href="https://github.com/ydushsanyal-gif"
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-3 rounded-full border border-primary/40 bg-gradient-to-r from-primary/15 to-primary/5 px-7 py-4 font-mono text-xs uppercase tracking-[0.28em] text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-glow-soft"
      >
        <Github className="h-4 w-4 text-primary" />
        Explore my more work on GitHub
        <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </div>
  </section>
);

export default Projects;