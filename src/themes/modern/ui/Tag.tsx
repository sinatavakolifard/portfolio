import styles from "./Tag.module.css";

export const Tag = ({ children }: { children: string }) => (
  <li className={styles.tag}>{children}</li>
);

export const TagList = ({ items }: { items: string[] }) =>
  items.length ? (
    <ul className={styles.list}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  ) : null;
