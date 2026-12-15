import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../../data";
import Prompt from "./ui/Prompt";
import Reveal from "../../shared/Reveal";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <div className="container">
      <Reveal className={styles.cta}>
        <Prompt className={styles.prompt}>./contact.sh</Prompt>
        <h2 className={styles.title}>
          Let's work together<i className="cursor" aria-hidden="true" />
        </h2>
        <p className={styles.text}>
          Have a role, project or question in mind? My inbox is always open.
        </p>
        <a href={`mailto:${profile.email}`} className={styles.mail}>
          {profile.email} <FiArrowUpRight />
        </a>
      </Reveal>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} {profile.name} · built with React &amp; TypeScript
        </p>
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
    </div>
  </footer>
);

export default Footer;
