import { forwardRef } from "react";
import styles from "./Education.module.css";
import rptuLogo from "/public/images/rptu-logo.webp";
import tabrizUniLogo from "/public/images/tabrizUni-logo.webp";

const Education = forwardRef<HTMLDivElement>(({}, ref) => {
  return (
    <div ref={ref} className={styles.container}>
      <h2 className={styles.h2}>Education:</h2>
      <div className={styles.educations}>
        <div className={styles.education}>
          <img className={styles.uniLogo} src={rptuLogo} alt="RPTU Logo" />
          <div className={styles.educationDetails}>
            <h3 className={styles.h3}>Master of Science in Computer Science</h3>
            <p className={styles.location}>
              RPTU Kaiserslautern-Landau - Germany
            </p>
            <p className={styles.location}>
              Software Engineering / Artificial Intelligence
            </p>
            <p className={styles.year}>2023 - 2026</p>
          </div>
        </div>
        <div className={styles.education}>
          <img
            className={styles.uniLogo}
            src={tabrizUniLogo}
            alt="Tabriz University Logo"
          />
          <div>
            <h3 className={styles.h3}>
              Bachelor of Science in Computer Engineering
            </h3>
            <p className={styles.location}>University of Tabriz - Iran</p>
            <p className={styles.location}>Software Engineering</p>
            <p className={styles.year}>2018 - 2022</p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Education;
