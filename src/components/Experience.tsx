import { forwardRef } from "react";
import styles from "./Experience.module.css";

type Role = {
  title: string;
  period: string;
  points: string[];
};

type Job = {
  company: string;
  location: string;
  period: string;
  roles: Role[];
};

const jobs: Job[] = [
  {
    company: "Cinemo GmbH",
    location: "Karlsruhe, Germany",
    period: "Dec 2023 – Present",
    roles: [
      {
        title:
          "Software Developer in Test & Automation Engineer (Full-time · Hybrid)",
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
        title:
          "Software Developer in Test & Quality Engineer (Part-time · On-site)",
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
    roles: [
      {
        title: "Full-stack Developer (Full-time · Remote)",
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
    roles: [
      {
        title: "Teaching Assistant (Apprenticeship · On-site)",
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
    roles: [
      {
        title: "Full-stack Developer (Internship · On-site)",
        period: "Sep 2019 – Dec 2019",
        points: [],
      },
    ],
  },
];

const Experience = forwardRef<HTMLDivElement>(({}, ref) => {
  return (
    <div ref={ref} className={styles.container}>
      <h2 className={styles.h2}>Experience:</h2>
      <div className={styles.jobs}>
        {jobs.map((job) => (
          <div key={job.company} className={styles.job}>
            <div className={styles.jobHeader}>
              <h3 className={styles.h3}>{job.company}</h3>
              <p className={styles.meta}>
                {job.location} • {job.period}
              </p>
            </div>
            {job.roles.map((role) => (
              <div key={role.title} className={styles.role}>
                <h4 className={styles.h4}>{role.title}</h4>
                {job.roles.length > 1 && (
                  <p className={styles.meta}>{role.period}</p>
                )}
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
        ))}
      </div>
    </div>
  );
});

export default Experience;
