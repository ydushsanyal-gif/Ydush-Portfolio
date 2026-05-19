import CloudBackdrop from "@/components/portfolio/CloudBackdrop";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import WelcomeIntro from "@/components/portfolio/WelcomeIntro";

const Index = () => {
  return (
    <main className="relative min-h-screen text-foreground">
      <WelcomeIntro />
      <CloudBackdrop />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
};

export default Index;
