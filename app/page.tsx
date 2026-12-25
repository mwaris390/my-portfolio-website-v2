import ClientInit from "@/components/ClientInit";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { PROJECT_CARDS } from "@/lib/projects";
import { yearsOfExperience } from "@/lib/experience";

export default function Home() {
  const years = yearsOfExperience();
  return (
    <>
      <ClientInit />
      <Nav />
      <main>
        <Hero years={years} />
        <About />
        <Services />
        <TechStack />
        <Experience />
        <Projects projects={PROJECT_CARDS} />
        <Contact />
      </main>
    </>
  );
}
