import { useEffect, useState } from "react";
import { sections } from "../data";

// The id of the section the visitor is looking at: the last one whose top has
// passed the middle of the viewport, or the last section at the very bottom of
// the page (it may be too short to ever reach the middle).
export const useActiveSection = () => {
  const [active, setActive] = useState<string>(sections[0].id);

  useEffect(() => {
    const update = () => {
      // The design may still be loading; wait until its sections exist.
      if (!document.getElementById(sections[0].id)) return;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      const middle = window.innerHeight / 2;
      let current: string = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= middle) current = id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Re-check when the page height changes, e.g. when a lazily loaded design
    // finishes rendering.
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      resizeObserver.disconnect();
    };
  }, []);

  return active;
};
