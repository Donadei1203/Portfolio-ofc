import { About } from "../components/About";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { Motion } from "../components/Motion";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Stack } from "../components/Stack";

export function HomePage() {
  return (
    <Motion>
      <div id="inicio" className="mx-auto max-w-6xl px-5 sm:px-8">
        <Header />
        <Hero />
      </div>
      <Marquee />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <About />
        <Projects />
        <Stack />
        <Skills />
        <Footer />
      </div>
    </Motion>
  );
}
