import { experience } from "../../data";

// A short fake commit hash per job, just for the git-log look.
const hash = (s: string) =>
  Array.from(s)
    .reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
    .toString(16)
    .padStart(7, "0")
    .slice(0, 7);
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import { TagList } from "./ui/Tag";
import styles from "./Experience.module.css";

const Experience = () => (
  <Section
    id="experience"
    index={2}
    title="Experience"
    subtitle="git log --career: from embedded test automation to full-stack development"
    alt
  >
    <ol className={styles.timeline}>
      {experience.map((job, i) => (
        <li key={job.company} className={styles.item}>
          <Reveal>
            <div className={styles.headBlock}>
              <p className={styles.commit}>
                <span className={styles.hash}>commit {hash(job.company)}</span>
                {i === 0 && (
                  <span className={styles.ref}>
                    {" "}(<span className={styles.head}>HEAD -&gt; current</span>)
                  </span>
                )}
              </p>
              <div className={styles.headRow}>
                <h3 className={styles.company}>{job.company}</h3>
                <span className={styles.period}>{job.period}</span>
              </div>
              <p className={styles.location}>{job.location}</p>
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
