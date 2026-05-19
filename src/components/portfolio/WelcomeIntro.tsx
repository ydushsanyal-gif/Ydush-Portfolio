import { useEffect, useState } from "react";
import { Cloud } from "lucide-react";

const bootLines = [
  "› init cloud-quarterly.os",
  "› authenticating IAM principal · ydush.sanyal",
  "› region ap-south-1 · vpc-0a1b · subnet ready",
  "› spinning up edge nodes · 4/4 healthy",
  "› streaming portfolio payload …",
];

const WelcomeIntro = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // skip on revisits within the same session for a snappier feel
    if (sessionStorage.getItem("intro:played") === "1") {
      setHidden(true);
      return;
    }
    document.body.style.overflow = "hidden";

    const lineTimer = setInterval(() => {
      setStep((s) => {
        if (s >= bootLines.length - 1) {
          clearInterval(lineTimer);
          return s;
        }
        return s + 1;
      });
    }, 380);

    const finishTimer = setTimeout(() => setDone(true), 2400);
    const hideTimer = setTimeout(() => {
      setHidden(true);
      document.body.style.overflow = "";
      sessionStorage.setItem("intro:played", "1");
    }, 3300);

    return () => {
      clearInterval(lineTimer);
      clearTimeout(finishTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700 ${
        done ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* scanning grid */}
      <div className="absolute inset-0 grid-overlay opacity-40" />
      {/* radial glow */}
      <div className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      {/* horizontal scanline */}
      <div className="intro-scanline pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="relative w-[min(560px,88vw)]">
        {/* logo ring */}
        <div className="mx-auto mb-8 grid h-24 w-24 place-items-center">
          <span className="absolute h-24 w-24 rounded-full border border-primary/40 intro-ring" />
          <span
            className="absolute h-24 w-24 rounded-full border border-primary/30 intro-ring"
            style={{ animationDelay: "0.4s" }}
          />
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-orange shadow-glow">
            <Cloud className="h-7 w-7 text-primary-foreground" strokeWidth={2.5} />
          </span>
        </div>

        {/* wordmark */}
        <div className="text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
            cloud quarterly · issue 01
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
            <span className="text-gradient-orange">YDUSH</span>
            <span className="text-foreground">.SANYAL</span>
          </h1>
        </div>

        {/* boot console */}
        <div className="glass mt-8 rounded-2xl p-5 font-mono text-[11px] leading-relaxed">
          {bootLines.map((line, i) => (
            <div
              key={line}
              className={`transition-opacity duration-300 ${
                i <= step ? "opacity-100" : "opacity-0"
              } ${i === step ? "text-primary" : "text-muted-foreground"}`}
            >
              {line}
              {i === step && !done && <span className="ml-1 inline-block w-2 animate-pulse text-primary">▌</span>}
            </div>
          ))}

          {/* progress bar */}
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-muted">
            <div className="intro-progress h-full rounded-full bg-gradient-orange" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeIntro;