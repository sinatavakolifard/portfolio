import { useLayoutEffect } from "react";

export type Theme = "modern" | "terminal";

export const THEMES: Theme[] = ["modern", "terminal"];

// Props every design's <Site> receives from App.
export type SiteProps = {
  active: string;
  // Section to show when the design mounts, so switching keeps your place.
  initialSection: string;
  onSwitchTheme: () => void;
  // Called on hover/focus of the switch button to start loading the other design.
  onPreloadOther: () => void;
};

// On first render, jump (without smooth scrolling) to the given section.
export const useInitialSection = (id: string) => {
  useLayoutEffect(() => {
    if (!id || id === "home") {
      window.scrollTo(0, 0);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    el.scrollIntoView();
    root.style.scrollBehavior = previous;
    // Run only on mount: later changes to `id` must not move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
