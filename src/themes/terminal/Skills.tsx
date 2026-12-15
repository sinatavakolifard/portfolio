import { skills } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import { TagList } from "./ui/Tag";
import styles from "./Skills.module.css";

const varName = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");

const Skills = () => (
  <Section
    id="skills"
    index={4}
    title="Skills"
    subtitle="tools and technologies I use day to day"
    alt
  >
    <div className={styles.grid}>
      {skills.map((group, i) => (
        <Reveal key={group.title} delay={(i % 3) * 80}>
          <div className={styles.card}>
            <h3 className={styles.title}>
              <span className={styles.keyword}>const</span> {varName(group.title)}{" "}
              <span className={styles.punct}>=</span>
            </h3>
            <TagList items={group.items} />
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
