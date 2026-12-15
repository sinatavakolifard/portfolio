import { useEffect, useState } from "react";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../../data";
import Reveal from "../../shared/Reveal";
import Prompt from "./ui/Prompt";
import Window from "./ui/Window";
import styles from "./Hero.module.css";

// Types `text` out one character at a time, unless the user prefers reduced motion.
const useTyping = (text: string, speed = 55, startDelay = 400) => {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [count, setCount] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) return;
    let timer: number;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            window.clearInterval(timer);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [text, speed, startDelay, reduce]);

  return { typed: text.slice(0, count), done: count >= text.length };
};

const Hero = () => {
  const { typed, done } = useTyping(profile.name);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.terminalWrap}>
          <Window title="sina@archlinux:~ — bash" bodyClassName={styles.terminal}>
            <Prompt className={styles.line}>whoami</Prompt>
            <h1 className={styles.name} aria-label={profile.name}>
              <span aria-hidden="true">{typed}</span>
              {!done && <i className="cursor" aria-hidden="true" />}
            </h1>

            <div className={`${styles.rest} ${done ? styles.show : ""}`}>
              <Prompt className={styles.line}>cat role.txt</Prompt>
              <p className={styles.title}>{profile.title}</p>

              <Prompt className={styles.line}>echo $LOCATION</Prompt>
              <p className={styles.output}>{profile.location}</p>

              <Prompt className={styles.line}>cat README.md</Prompt>
              <p className={styles.output}>{profile.tagline}</p>

              <div className={styles.actions}>
                <a href="#projects" className={styles.primary}>
                  ./view-projects <FiArrowRight />
                </a>
                <a href={`mailto:${profile.email}`} className={styles.secondary}>
                  ./contact
                </a>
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
              </div>

              <Prompt className={styles.line} cursor />
            </div>
          </Window>
        </Reveal>

        <Reveal delay={200} className={styles.pictureWrap}>
          <Window title="profile.webp">
            <div className={styles.picture}>
              <img
                src="/images/SinaTavakolifard.webp"
                alt={profile.name}
                width={600}
                height={600}
              />
            </div>
          </Window>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
