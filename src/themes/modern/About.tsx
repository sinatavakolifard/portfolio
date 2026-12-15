import { about, facts, languages } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import styles from "./About.module.css";

const About = () => (
  <Section id="about" index={1} title="About me">
    <div className={styles.grid}>
      <Reveal className={styles.text}>
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>

      <Reveal delay={120} className={styles.aside}>
        <dl className={styles.facts}>
          {facts.map(({ label, value }) => (
            <div key={label} className={styles.fact}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Languages</h3>
          <ul className={styles.languages}>
            {languages.map(({ name, level }) => (
              <li key={name}>
                <span>{name}</span>
                <span className={styles.level}>{level}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </Section>
);

export default About;
