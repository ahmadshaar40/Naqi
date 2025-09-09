// src/components/SectionRequest.js
import styles from "../styles/SectionRequest.module.css";

export default function SectionRequest({ subtitle, percent, desc, btnText, imgSrc }) {
  return (
    <div className={` ${styles.sectionRequest}`}>
      <div className={styles.requestImg}>
        <img src={imgSrc} alt={subtitle} />
      </div>
      <div className={styles.requestdiv}>
  <div className={styles.requestContent}>
        <div className={styles.requestSubtitle}>{subtitle}</div>
        <div className={styles.requestPer}>{percent}</div>
        <div className={styles.requestDesc}>{desc}</div>
        <a className={styles.btnRequest} href="#">
          {btnText}
        </a>
      </div>
      </div>
    
    </div>
  );
}
