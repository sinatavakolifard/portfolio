// All site content lives here so the design can change without touching it.

export const profile = {
  name: "Sina Tavakolifard",
  firstName: "Sina",
  title: "Software Developer & Automation Engineer",
  location: "Düsseldorf, Germany",
  tagline:
    "I build test automation frameworks and full-stack applications, from embedded Linux and mobile to the web, with a focus on reliable, high-quality software.",
  email: "sinatavakolifard@gmail.com",
  website: "https://sinacodes.de",
  github: "https://github.com/sinatavakolifard",
  linkedin: "https://www.linkedin.com/in/sinatavakolifard/",
};

export const about = [
  "I am a Software Developer and Automation Engineer with more than 5 years of experience, including 3 years at Cinemo building automation frameworks and end-to-end testing of mobile, web, backend and embedded Linux applications using Python, Selenium, Appium and Playwright.",
  "I work with Jenkins, Docker and GitHub in Agile/Scrum teams, and collaborate with AI agents to develop new features. I am also experienced in full-stack development with React, Node.js and Express.js, and hold a Master of Science in Computer Science from RPTU Kaiserslautern-Landau.",
];

export const facts: { label: string; value: string }[] = [
  { label: "Experience", value: "5+ years" },
  { label: "Based in", value: "Düsseldorf, Germany" },
  { label: "Education", value: "M.Sc. Computer Science" },
  { label: "Currently", value: "Cinemo GmbH" },
];

export const languages: { name: string; level: string }[] = [
  { name: "English", level: "Full Professional" },
  { name: "German", level: "B1" },
  { name: "Persian", level: "Native" },
  { name: "Turkish", level: "Professional Working" },
];

export type Role = {
  title: string;
  type: string;
  period: string;
  points: string[];
};

export type Job = {
  company: string;
  location: string;
  period: string;
  roles: Role[];
  tags: string[];
};

export const experience: Job[] = [
  {
    company: "Cinemo GmbH",
    location: "Karlsruhe, Germany",
    period: "Dec 2023 – Present",
    tags: ["Python", "Appium", "Playwright", "Selenium", "Docker", "Jenkins", "Embedded Linux"],
    roles: [
      {
        title: "Software Developer in Test & Automation Engineer",
        type: "Full-time · Hybrid",
        period: "Feb 2026 – Present",
        points: [
          "Implemented a test automation framework covering a wide range of test cases, making the application more reliable.",
          "Contributed to application development from the very beginning, developing and testing its features simultaneously.",
          "Collaborated with AI agents to introduce innovative features for backend and embedded Linux products.",
          "Designed and executed E2E automated tests for embedded, mobile and web applications using tools such as Appium and Playwright.",
          "Worked on the continuous improvement of testing processes, ensuring delivery of high-quality software.",
        ],
      },
      {
        title: "Software Developer in Test & Quality Engineer",
        type: "Part-time · On-site",
        period: "Dec 2023 – Jan 2026",
        points: [
          "Automated E2E tests for embedded multimedia apps using Python, Selenium and Appium, running in various CI/CD pipelines.",
          "Investigated failures and pipeline issues, found root causes, and worked closely with developers to resolve defects.",
          "Used Docker to create consistent test environments for both local and CI/CD execution.",
          "Collaborated daily with developers and QA teams within Agile/Scrum workflows using Jira and Confluence.",
        ],
      },
    ],
  },
  {
    company: "Pico Company",
    location: "Istanbul, Türkiye",
    period: "Jun 2020 – Sep 2022",
    tags: ["React", "Node.js", "Express.js", "Python"],
    roles: [
      {
        title: "Full-stack Developer",
        type: "Full-time · Remote",
        period: "Jun 2020 – Sep 2022",
        points: [
          "Developed full-stack applications using React, Node.js and Express.js, enhancing user experience and functionality.",
          "Deployed applications on servers, ensuring easier accessibility and higher performance.",
          "Increased development productivity by automating testing and validation of applications with Python.",
        ],
      },
    ],
  },
  {
    company: "University of Tabriz",
    location: "Tabriz, Iran",
    period: "Feb 2022 – Jul 2022",
    tags: ["Java", "OOP", "Teaching"],
    roles: [
      {
        title: "Teaching Assistant",
        type: "Apprenticeship · On-site",
        period: "Feb 2022 – Jul 2022",
        points: [
          "Assisted in teaching an advanced Java programming course focused on object-oriented programming.",
          "Developed instructional materials and resources to strengthen students' understanding of core programming principles.",
          "Provided one-on-one support to students, encouraging them to work and learn collaboratively.",
        ],
      },
    ],
  },
  {
    company: "Tab Tarh",
    location: "Tabriz, Iran",
    period: "Sep 2019 – Dec 2019",
    tags: [],
    roles: [
      {
        title: "Full-stack Developer",
        type: "Internship · On-site",
        period: "Sep 2019 – Dec 2019",
        points: [],
      },
    ],
  },
];

export type Project = {
  title: string;
  label: string;
  year?: string;
  context: string;
  points: string[];
  tags: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Continuous Data Collection for Human Activity Recognition",
    label: "Master's Thesis",
    year: "2026",
    context: "DFKI (Embedded Intelligence) & RPTU Kaiserslautern-Landau",
    featured: true,
    points: [
      "Built a privacy-focused framework for real-world smartphone IMU data collection for large-scale HAR research.",
      "Developed a Flutter app (Android/iOS) recording 34 Hz IMU data with consent, anonymous profiles and activity labels.",
      "Implemented a FastAPI and PostgreSQL backend (async SQLAlchemy, Alembic) for compressed data uploads with SHA-256 integrity checks, automatic retries and user-triggered server-side data deletion, covered by pytest suites.",
      "Added a researcher dashboard for filtering and ZIP export, containerized with Docker Compose and Caddy (HTTPS).",
    ],
    tags: ["Flutter", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "pytest"],
    links: [
      {
        label: "App repo",
        href: "https://github.com/sinatavakolifard/dfki_human_activity_recognition",
      },
      {
        label: "Backend repo",
        href: "https://github.com/sinatavakolifard/dfki_har_backend",
      },
    ],
  },
  {
    title: "EasyGerman",
    label: "Podcast-to-Vocabulary Learning App",
    year: "2026",
    context: "Personal Project",
    points: [
      "Built an NLP pipeline that transcribes podcasts (Whisper), lemmatizes (spaCy), filters by CEFR level and translates.",
      "Developed a React/TypeScript web app and CLI on a Flask API with accounts, saved library and favourites (SQLite).",
      "Added offline translation (Wiktionary + Opus-MT) and self-hosted the app using Cloudflare Tunnel with HTTPS.",
    ],
    tags: ["Python", "Flask", "React", "TypeScript", "Whisper", "spaCy"],
    links: [
      { label: "Live site", href: "https://easygerman.sinacodes.de" },
      { label: "Source", href: "https://github.com/sinatavakolifard/easygerman" },
    ],
  },
  {
    title: "Flathunter",
    label: "Rental Listing Crawler · Open-Source Fork",
    year: "2026",
    context: "Open-Source Contribution",
    points: [
      "Refactored the Kleinanzeigen crawler to drop headless Chrome and extracted address and availability information.",
      "Fixed a data-loss bug where crawls wiped enriched fields, and added a backfill script for unvisited listings.",
      "Redesigned the Flask UI with an interactive map view, filters, starring and seen-tracking (24 commits, ~4.7k lines).",
    ],
    tags: ["Python", "Flask", "Web Scraping"],
    links: [],
  },
  {
    title: "LLM Job Matching Pipeline",
    label: "Job Matching & Test-Scoring with Local LLMs",
    year: "2026",
    context: "Personal Project",
    points: [
      "Built a Python service that polls four job boards, de-duplicates postings and scores each against a CV via Ollama.",
      "Iterated the scoring prompt and rubric against manually labelled results to reduce false positives.",
      "Built a Flask/React dashboard with Telegram alerts, resumable batch processing, rate limiting and retries.",
    ],
    tags: ["Python", "Flask", "React", "Ollama"],
    links: [],
  },
  {
    title: "Portfolio Website",
    label: "This site",
    context: "Personal Project",
    points: [
      "Designed and built this personal portfolio to present my background, experience, skills, projects and education in one place.",
    ],
    tags: ["React", "TypeScript", "Vite"],
    links: [
      { label: "Live site", href: "https://sinacodes.de" },
      { label: "Source", href: "https://github.com/sinatavakolifard/portfolio" },
    ],
  },
];

export const skills: { title: string; items: string[] }[] = [
  {
    title: "Test Automation",
    items: ["Selenium", "Appium", "Playwright", "pytest", "Postman", "Allure", "E2E Testing", "Quality Engineering"],
  },
  {
    title: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "Dart", "Go", "Rust", "Java", "HTML"],
  },
  {
    title: "Full-Stack",
    items: ["React", "Node.js", "Express.js", "Flask", "FastAPI", "Flutter", "SQLAlchemy", "REST APIs"],
  },
  {
    title: "DevOps & Tools",
    items: ["Jenkins", "Docker", "GitHub", "Linux", "Embedded Linux", "Jira", "Confluence"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "Methods & AI",
    items: ["Agile / Scrum", "AI Agents", "Ollama (local LLMs)", "PyTorch", "Whisper", "spaCy"],
  },
];

export type Degree = {
  degree: string;
  school: string;
  location: string;
  focus: string;
  period: string;
  logo: string;
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
] as const;

export const education: Degree[] = [
  {
    degree: "Master of Science in Computer Science",
    school: "RPTU Kaiserslautern-Landau",
    location: "Germany",
    focus: "Software Engineering / Artificial Intelligence",
    period: "2023 – 2026",
    logo: "/images/rptu-logo.webp",
  },
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "University of Tabriz",
    location: "Iran",
    focus: "Software Engineering",
    period: "2018 – 2022",
    logo: "/images/tabrizUni-logo.webp",
  },
];
