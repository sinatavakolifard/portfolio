import { useEffect, useRef, useState } from "react";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";

function App() {
  const ref0 = useRef<HTMLDivElement>(null);
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);
  const ref4 = useRef<HTMLDivElement>(null);
  const ref5 = useRef<HTMLDivElement>(null);
  const refs = [ref0, ref1, ref2, ref3, ref4, ref5];

  const [activeSection, setActiveSection] = useState(0);

  const scrollToComponent = (componentId: number) => {
    refs[componentId].current?.scrollIntoView({ behavior: "smooth" });
  };

  // Highlight the nav item for whichever section is crossing the middle of the
  // viewport, so the active item updates as the user scrolls manually too.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = refs.findIndex((r) => r.current === entry.target);
            if (index !== -1) setActiveSection(index);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    refs.forEach((r) => r.current && observer.observe(r.current));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <NavBar selected={activeSection} scroll={(i) => scrollToComponent(i)} />
      <Home ref={refs[0]} />
      <About ref={refs[1]} />
      <Experience ref={refs[2]} />
      <Projects ref={refs[3]} />
      <Skills ref={refs[4]} />
      <Education ref={refs[5]} />
    </>
  );
}

export default App;
