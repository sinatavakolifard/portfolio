import { experience } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import { TagList } from "./ui/Tag";
import styles from "./Experience.module.css";

const Experience = () => (
  <Section
    id="experience"
    index={2}
    title="Experience"
    subtitle="Where I've worked, from embedded test automation to full-stack development."
    alt
  >
    <ol className={styles.timeline}>
      {experience.map((job) => (
        <li key={job.company} className={styles.item}>
          <Reveal>
            <div className={styles.head}>
              <div>
                <h3 className={styles.company}>{job.company}</h3>
                <p className={styles.location}>{job.location}</p>
              </div>
              <span className={styles.period}>{job.period}</span>
            </div>

            <div className={styles.roles}>
              {job.roles.map((role) => (
                <div key={role.title + role.period} className={styles.role}>
                  <h4 className={styles.roleTitle}>{role.title}</h4>
                  <p className={styles.roleMeta}>
                    {role.type}
                    {job.roles.length > 1 && <> · {role.period}</>}
                  </p>
                  {role.points.length > 0 && (
                    <ul className={styles.points}>
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <TagList items={job.tags} />
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
