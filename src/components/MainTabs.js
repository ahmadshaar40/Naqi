// src/components/MainTabs.js
import styles from "../styles/MainTabs.module.css";

export default function MainTabs() {
  const tabs = [
    { title: "للطلب", subtitle: "سجل رقمك", icon: "/images/icons/1.png" },
    { title: "اطلب", subtitle: "صيانة دورية", icon: "/images/icons/1.png" },
    { title: "شكوى", subtitle: "او صيانة طارئة", icon: "/images/icons/1.png" },
    { title: "الدعم الفني", subtitle: "920021500", icon: "/images/icons/1.png" },
  ];

  return (
    <section className={styles.mainTabs}>
      <div className="container">
        <div className="row">
          {tabs.map((tab, index) => (
            <div className="col-md-3" key={index}>
              <div className={`${styles.tab1} d-flex align-items-center justify-content-center`}>
                <div className={styles.tabImg}>
                  <img src={tab.icon} alt={tab.title} />
                </div>
                <div className={styles.tabContent}>
                  <div className={styles.tabTitle}>{tab.title}</div>
                  <div className={styles.tabSubtitle}>{tab.subtitle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
