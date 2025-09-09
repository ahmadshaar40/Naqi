// src/components/SectionItem.js
import styles from "../styles/SectionItem.module.css";

export default function SectionItem({ imgSrc, title }) {
  return (
    <div className={styles.sectionItem}>
      <div className={styles.sectionImg}>
        <img src={imgSrc} alt={title} />
      </div>
      <div className={styles.sectionItemTitle}>{title}</div>
    </div>
  );
}
