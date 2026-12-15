import { forwardRef } from "react";
import styles from "./Skills.module.css";

const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Test Automation:",
    items: [
      "Selenium",
      "Appium",
      "Playwright",
      "pytest",
      "Postman",
      "Allure",
      "E2E Testing",
      "Quality Engineering",
    ],
  },
  {
    title: "Programming:",
    items: ["Python", "JavaScript", "TypeScript", "Dart", "Go", "Rust", "Java", "HTML"],
  },
  {
    title: "Full-Stack:",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "Flask",
      "FastAPI",
      "Flutter",
      "SQLAlchemy",
      "REST APIs",
    ],
  },
  {
    title: "DevOps & Tools:",
    items: [
      "Jenkins",
      "Docker",
      "GitHub",
      "Linux",
      "Embedded Linux",
      "Jira",
      "Confluence",
    ],
  },
  {
    title: "Databases:",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "Methods & AI:",
    items: [
      "Agile / Scrum",
      "AI Agents",
      "Ollama (local LLMs)",
      "PyTorch",
      "Whisper",
      "spaCy",
    ],
  },
];

const Skills = forwardRef<HTMLDivElement>(({}, ref) => {
  return (
    <div ref={ref} className={styles.container}>
      <h2 className={styles.h2}>Skills:</h2>
      <div className={styles.skills}>
        {skillGroups.map((group) => (
          <div key={group.title} className={styles.skill}>
            <h3 className={styles.h3}>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
});

export default Skills;
