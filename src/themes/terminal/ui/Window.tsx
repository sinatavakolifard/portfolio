import { ReactNode } from "react";
import { FiFileText, FiImage, FiTerminal } from "react-icons/fi";
import styles from "./Window.module.css";

type Props = {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
};

// Pick an app icon from the window title: image viewer, text editor or terminal.
const iconFor = (title: string) => {
  if (/\.(webp|png|jpe?g)$/.test(title)) return <FiImage />;
  if (/\.\w+$/.test(title)) return <FiFileText />;
  return <FiTerminal />;
};

// A Linux desktop window: app icon and title on the left, and minimize,
// maximize and close buttons on the right (decorative only).
const Window = ({ title, children, className = "", bodyClassName = "" }: Props) => (
  <div className={`${styles.window} ${className}`}>
    <div className={styles.titlebar}>
      <span className={styles.icon} aria-hidden="true">
        {iconFor(title)}
      </span>
      <span className={styles.title}>{title}</span>
      <span className={styles.controls} aria-hidden="true">
        <i className={styles.minimize} />
        <i className={styles.maximize} />
        <i className={styles.close} />
      </span>
    </div>
    <div className={`${styles.body} ${bodyClassName}`}>{children}</div>
  </div>
);

export default Window;
