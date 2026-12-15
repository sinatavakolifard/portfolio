import { about, facts, languages } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import Window from "./ui/Window";
import styles from "./About.module.css";

const key = (label: string) => label.toLowerCase().replace(/\s+(\w)/g, (_, c) => c.toUpperCase());

const About = () => (
  <Section id="about" index={1} title="About me">
    <div className={styles.grid}>
      <Reveal>
        <Window title="about.md" bodyClassName={styles.text}>
          <p className={styles.heading}># Hello there 👋</p>
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Window>
      </Reveal>

      <Reveal delay={120}>
        <Window title="sina.json" bodyClassName={styles.code}>
          <pre>
            <code>
              <span className={styles.punct}>{"{"}</span>
              {"\n"}
              {facts.map(({ label, value }) => (
                <span key={label}>
                  {"  "}
                  <span className={styles.key}>"{key(label)}"</span>
                  <span className={styles.punct}>: </span>
                  <span className={styles.string}>"{value}"</span>
                  <span className={styles.punct}>,</span>
                  {"\n"}
                </span>
              ))}
              {"  "}
              <span className={styles.key}>"languages"</span>
              <span className={styles.punct}>: {"{"}</span>
              {"\n"}
              {languages.map(({ name, level }, i) => (
                <span key={name}>
                  {"    "}
                  <span className={styles.key}>"{name}"</span>
                  <span className={styles.punct}>: </span>
                  <span className={styles.string}>"{level}"</span>
                  <span className={styles.punct}>{i < languages.length - 1 ? "," : ""}</span>
                  {"\n"}
                </span>
              ))}
              {"  "}
              <span className={styles.punct}>{"}"}</span>
              {"\n"}
              <span className={styles.punct}>{"}"}</span>
            </code>
          </pre>
        </Window>
      </Reveal>
    </div>
  </Section>
);

export default About;
