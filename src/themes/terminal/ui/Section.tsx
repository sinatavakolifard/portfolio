import { ReactNode } from "react";
import Prompt from "./Prompt";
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

// Section header styled as a shell prompt: `[sina@archlinux ~]$ cd experience`.
const Section = ({ id, index, title, subtitle, alt, children }: Props) => (
  <section id={id} className={`${styles.section} ${alt ? styles.alt : ""}`}>
    <div className="container">
      <Reveal>
        <header className={styles.header}>
          <Prompt className={styles.prompt}>cd {id}</Prompt>
          <h2 className={styles.title}>
            <span className={styles.index}>{String(index).padStart(2, "0")}.</span>
            {title}
          </h2>
          {subtitle && <p className={styles.subtitle}>// {subtitle}</p>}
        </header>
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
