import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../../data";
import Reveal from "../../shared/Reveal";
import Section from "./ui/Section";
import { TagList } from "./ui/Tag";
import styles from "./Projects.module.css";

const Projects = () => (
  <Section
    id="projects"
    index={3}
    title="Projects"
    subtitle="Research, personal and open-source work I've built recently."
  >
    <div className={styles.grid}>
      {projects.map((project, i) => (
        <Reveal
          key={project.title}
          delay={project.featured ? 0 : (i % 2) * 100}
          className={project.featured ? styles.featured : ""}
        >
          <article className={styles.card}>
            <div className={styles.top}>
              <span className={styles.label}>{project.label}</span>
              {project.year && <span className={styles.year}>{project.year}</span>}
            </div>

            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.context}>{project.context}</p>

            <ul className={styles.points}>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className={styles.bottom}>
              <TagList items={project.tags} />
              {project.links.length > 0 && (
                <div className={styles.links}>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.href.includes("github.com") ? <FiGithub /> : <FiExternalLink />}
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Projects;
