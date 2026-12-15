import { ReactNode } from "react";
import Reveal from "../../../shared/Reveal";
import styles from "./Section.module.css";

type Props = {
  id: string;
  index: number;
  title: string;
  subtitle?: string;
  alt?: boolean;
  children: ReactNode;
};

const Section = ({ id, index, title, subtitle, alt, children }: Props) => (
  <section id={id} className={`${styles.section} ${alt ? styles.alt : ""}`}>
    <div className="container">
      <Reveal>
        <header className={styles.header}>
          <span className={styles.index}>
            {String(index).padStart(2, "0")}
          </span>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
