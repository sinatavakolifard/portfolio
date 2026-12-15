import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import { profile } from "../../data";
import Reveal from "../../shared/Reveal";
import styles from "./Hero.module.css";

const Hero = () => (
  <section id="home" className={styles.hero}>
    <div className={styles.glow} aria-hidden="true" />
    <div className={`container ${styles.inner}`}>
      <div className={styles.text}>
        <Reveal>
          <p className={styles.status}>
            <FiMapPin /> {profile.location}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className={styles.name}>
            Hi, I'm <span>{profile.name}</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className={styles.title}>{profile.title}</p>
        </Reveal>
        <Reveal delay={240}>
          <p className={styles.tagline}>{profile.tagline}</p>
        </Reveal>
        <Reveal delay={320}>
          <div className={styles.actions}>
            <a href="#projects" className={styles.primary}>
              View my work <FiArrowRight />
            </a>
            <a href={`mailto:${profile.email}`} className={styles.secondary}>
              Get in touch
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
        </Reveal>
      </div>

      <Reveal delay={200} className={styles.pictureWrap}>
        <div className={styles.picture}>
          <img
            src="/images/SinaTavakolifard.webp"
            alt={profile.name}
            width={600}
            height={600}
          />
        </div>
      </Reveal>
    </div>
  </section>
);

export default Hero;
