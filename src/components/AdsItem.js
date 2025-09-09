import styles from "../styles/AdsItem.module.css";

export default function AdsItem({ image, title, subtitle, variant = "default", reverse = false }) {
  const itemClass =
    variant === "alt"
      ? `${styles.adsItem} ${styles.adsItem2}`
      : styles.adsItem;

  return (
    <div className={itemClass}>
      <div className="row align-items-center" style={{ flexDirection: reverse ? 'row' : 'row-reverse' }}>
        {/* العمود النصي */}
        <div className="col-md-6">
          <div className={styles.adsTitle} style={{ textAlign: reverse ? 'right' : 'left' }}>
            {title}
          </div>
          <div className={styles.adsSubtitle} style={{ textAlign: reverse ? 'right' : 'left' }}>
            {subtitle}
          </div>
        </div>
        {/* العمود الصورة */}
        <div className="col-md-6">
          <img src={image} alt={title} />
        </div>
      </div>
    </div>
  );
}
