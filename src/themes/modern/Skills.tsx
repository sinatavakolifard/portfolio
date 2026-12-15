import { skills } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import { TagList } from "./ui/Tag";
import styles from "./Skills.module.css";

const Skills = () => (
  <Section
    id="skills"
    index={4}
    title="Skills"
    subtitle="Tools and technologies I use day to day."
    alt
  >
    <div className={styles.grid}>
      {skills.map((group, i) => (
        <Reveal key={group.title} delay={(i % 3) * 80}>
          <div className={styles.card}>
            <h3 className={styles.title}>{group.title}</h3>
            <TagList items={group.items} />
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
