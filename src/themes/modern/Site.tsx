import { SiteProps, useInitialSection } from "../../shared/theme";
import NavBar from "./NavBar";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Skills from "./Skills";
import Education from "./Education";
import Footer from "./Footer";

const Site = ({ active, initialSection, onSwitchTheme, onPreloadOther }: SiteProps) => {
  useInitialSection(initialSection);

  return (
    <div className="site">
      <NavBar active={active} onSwitchTheme={onSwitchTheme} onPreloadOther={onPreloadOther} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer />
    </div>
  );
};

export default Site;
