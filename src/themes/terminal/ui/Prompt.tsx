import { ReactNode } from "react";
import styles from "./Prompt.module.css";

type Props = {
  children?: ReactNode;
  cursor?: boolean;
  className?: string;
};

// Arch Linux's default bash prompt: [sina@archlinux ~]$ <command>
const Prompt = ({ children, cursor, className = "" }: Props) => (
  <p className={`${styles.prompt} ${className}`}>
    <span className={styles.bracket}>[</span>
    <span className={styles.user}>sina@archlinux</span>{" "}
    <span className={styles.path}>~</span>
    <span className={styles.bracket}>]$</span> {children}
    {cursor && <i className="cursor" aria-hidden="true" />}
  </p>
);

export default Prompt;
