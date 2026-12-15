import { education } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import styles from "./Education.module.css";

const Education = () => (
  <Section id="education" index={5} title="Education">
    <div className={styles.grid}>
      {education.map((item, i) => (
        <Reveal key={item.degree} delay={i * 100}>
          <article className={styles.card}>
            <img className={styles.logo} src={item.logo} alt={`${item.school} logo`} width={72} height={72} />
            <div className={styles.body}>
              <span className={styles.period}>{item.period}</span>
              <h3 className={styles.degree}>{item.degree}</h3>
              <p className={styles.school}>
                {item.school}
                {item.location && ` · ${item.location}`}
              </p>
              <p className={styles.focus}>{item.focus}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Education;
