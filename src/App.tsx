import { Suspense, lazy, useLayoutEffect, useState } from "react";
import { THEMES, Theme } from "./shared/theme";
import { useActiveSection } from "./shared/useActiveSection";
import ModernSite from "./themes/modern/Site";

// The terminal design is only downloaded when someone asks for it.
const loadTerminal = () => import("./themes/terminal/Site");
const TerminalSite = lazy(loadTerminal);

const STORAGE_KEY = "theme";

// A ?theme=terminal link wins, then the visitor's last choice, then modern.
const initialTheme = (): Theme => {
  const fromUrl = new URLSearchParams(window.location.search).get("theme");
  if (THEMES.includes(fromUrl as Theme)) return fromUrl as Theme;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(saved as Theme)) return saved as Theme;
  } catch {
    // Storage can be blocked (e.g. private mode); fall back to the default.
  }
  return "modern";
};

function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [startSection, setStartSection] = useState("home");
  const active = useActiveSection();

  // Set before paint so a design never shows with the other one's colours.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore: the choice just won't be remembered.
    }
  }, [theme]);

  const switchTheme = () => {
    setStartSection(active);
    setTheme(theme === "modern" ? "terminal" : "modern");
  };

  const siteProps = {
    active,
    initialSection: startSection,
    onSwitchTheme: switchTheme,
    onPreloadOther: () => {
      if (theme === "modern") loadTerminal();
    },
  };

  return theme === "terminal" ? (
    <Suspense fallback={null}>
      <TerminalSite key="terminal" {...siteProps} />
    </Suspense>
  ) : (
    <ModernSite key="modern" {...siteProps} />
  );
}

export default App;
