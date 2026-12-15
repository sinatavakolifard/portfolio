import { useEffect, useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiMonitor, FiX } from "react-icons/fi";
import { profile, sections } from "../../data";
import styles from "./NavBar.module.css";

type Props = {
  active: string;
  onSwitchTheme: () => void;
  onPreloadOther: () => void;
};

const NavBar = ({ active, onSwitchTheme, onPreloadOther }: Props) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the window grows to desktop width.
  useEffect(() => {
    const onResize = () => window.innerWidth > 980 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={[
        styles.nav,
        scrolled || open ? styles.scrolled : "",
        open ? styles.open : "",
      ].join(" ")}
    >
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo} onClick={() => setOpen(false)}>
          <span>~/</span>
          {profile.firstName.toLowerCase()}
          <i className="cursor" aria-hidden="true" />
        </a>

        <nav className={styles.links} aria-label="Main">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? styles.active : ""}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className={styles.dot}>./</span>
              {label.toLowerCase()}
            </a>
          ))}
        </nav>

        <div className={styles.social}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <FiMail />
          </a>
        </div>

        <button
          type="button"
          className={styles.themeSwitch}
          onClick={onSwitchTheme}
          onMouseEnter={onPreloadOther}
          onFocus={onPreloadOther}
          title="Switch back to the regular version of this site"
          aria-label="Switch back to the regular version of this site"
        >
          <FiMonitor aria-hidden="true" />
          <span>startx</span>
        </button>

        <button
          type="button"
          className={styles.toggle}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
};

export default NavBar;
