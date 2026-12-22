import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import PipelineDiagram from "@/components/PipelineDiagram";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main id="home">
      <Nav />
      <Hero />
      <Projects />
      <Experience />
      <Testimonials />
      <PipelineDiagram />
      <Stack />
      <Contact />
    </main>
  );
}
