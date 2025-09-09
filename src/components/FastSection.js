// components/FastSection.js
import styles from "../styles/FastItem.module.css";
import fastItems from "./fastItems";

export default function FastSection() {
  return (
    <section className="fast py-8">
      <div className="container">
        <h2 className={`sectionTitle thirdcolor`}>
          خدمات للتسوق بشكل أسرع
        </h2>
        <div className="row">
          {fastItems.map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className={styles.fastItem}>
                <img src={item.img} alt={item.title} />
                <div className={styles.fastitemtitle}>
                  {item.title}
                </div>
                <div className={styles.fastitemsubtitle}>
                  {item.subtitle}
                </div>
                <a className={styles.fastitemmore} href={item.link}>
                  <span>
                    المزيد
                  </span>
                  <img src="/images/icons/arrow.png" alt="arrow" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
