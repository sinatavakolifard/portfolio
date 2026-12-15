import { forwardRef } from "react";
import styles from "./Projects.module.css";

type Project = {
  title: string;
  subtitle: string;
  points: string[];
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    title:
      "Master's Thesis — Framework for Continuous Data Collection for Human Activity Recognition",
    subtitle:
      "2026 · DFKI (Embedded Intelligence) & RPTU Kaiserslautern-Landau · Flutter, FastAPI, PostgreSQL, Docker",
    points: [
      "Built a privacy-focused framework for real-world smartphone IMU data collection for large-scale HAR research.",
      "Developed a Flutter app (Android/iOS) recording 34 Hz IMU data with consent, anonymous profiles and activity labels.",
      "Implemented a FastAPI and PostgreSQL backend (async SQLAlchemy, Alembic) for compressed data uploads with SHA-256 integrity checks, automatic retries and user-triggered server-side data deletion, covered by pytest suites.",
      "Added a researcher dashboard for filtering and ZIP export, containerized with Docker Compose and Caddy (HTTPS).",
    ],
    links: [
      {
        label: "Link to App Repo",
        href: "https://github.com/sinatavakolifard/dfki_human_activity_recognition",
      },
      {
        label: "Link to Backend Repo",
        href: "https://github.com/sinatavakolifard/dfki_har_backend",
      },
    ],
  },
  {
    title: "EasyGerman — Podcast-to-Vocabulary Learning App",
    subtitle:
      "2026 · Personal Project · Python, Flask, React, TypeScript, Whisper, spaCy",
    points: [
      "Built an NLP pipeline that transcribes podcasts (Whisper), lemmatizes (spaCy), filters by CEFR level and translates.",
      "Developed a React/TypeScript web app and CLI on a Flask API with accounts, saved library and favourites (SQLite).",
      "Added offline translation (Wiktionary + Opus-MT) and self-hosted the app using Cloudflare Tunnel with HTTPS.",
    ],
    links: [
      { label: "Link to Website", href: "https://easygerman.sinacodes.de" },
      {
        label: "Link to Github Repo",
        href: "https://github.com/sinatavakolifard/easygerman",
      },
    ],
  },
  {
    title: "Flathunter — Rental Listing Crawler (Open-Source Fork)",
    subtitle: "2026 · Open-Source Contribution · Python, Flask, Web Scraping",
    points: [
      "Refactored the Kleinanzeigen crawler to drop headless Chrome and extracted address and availability information.",
      "Fixed a data-loss bug where crawls wiped enriched fields, and added a backfill script for unvisited listings.",
      "Redesigned the Flask UI with an interactive map view, filters, starring and seen-tracking (24 commits, ~4.7k lines).",
    ],
    links: [],
  },
  {
    title: "LLM-Based Job Matching & Test-Scoring Pipeline",
    subtitle: "2026 · Personal Project · Python, Flask, React, Ollama",
    points: [
      "Built a Python service that polls four job boards, de-duplicates postings and scores each against a CV via Ollama.",
      "Iterated the scoring prompt and rubric against manually labelled results to reduce false positives.",
      "Built a Flask/React dashboard with Telegram alerts, resumable batch processing, rate limiting and retries.",
    ],
    links: [],
  },
  {
    title: "Portfolio Website",
    subtitle: "Personal Project · React, TypeScript",
    points: [
      "Designed and built this personal portfolio website to present my background, experience, skills, projects, and education in one place.",
    ],
    links: [
      { label: "Link to Website", href: "https://sinacodes.de" },
      {
        label: "Link to Github Repo",
        href: "https://github.com/sinatavakolifard/portfolio",
      },
    ],
  },
];

const Projects = forwardRef<HTMLDivElement>(({}, ref) => {
  return (
    <div ref={ref} className={styles.container}>
      <h2 className={styles.h2}>Projects:</h2>

      <div className={styles.projects}>
        {projects.map((project) => (
          <div key={project.title} className={styles.project}>
            <h3 className={styles.h3}>{project.title}</h3>
            <p className={styles.subtitle}>{project.subtitle}</p>
            <ul className={styles.projectDescription}>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {project.links.map((link) => (
              <a
                key={link.href}
                className={styles.links}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});

export default Projects;
