import AdsItem from "./AdsItem";
import styles from "../styles/AdsSection.module.css";

export default function AdsSection() {
  const ads = [
    { image: "/images/ads/1.png", title: "هواء اكثر نقاءاً", subtitle: "مع منقيات الهواء" },
    { image: "/images/ads/2.png", title: "برد صيفك مع", subtitle: "برادة مياه نقي" },
   
  ];

  return (
    <section className={styles.AdsSection}>
      <div className="container">
        <div className="row">
          {ads.map((item, idx) => (
            <div className="col-md-6" key={idx}>
              <AdsItem
                image={item.image}
                title={item.title}
                subtitle={item.subtitle}
                variant={idx % 2 === 1 ? "alt" : "default"} // كل ثانية ads-item2
                reverse={idx % 2 === 0} // الأول والثالث → النص يمين + الصورة يسار
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
