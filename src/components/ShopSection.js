// src/components/ShopSection.js
import ShopItem from "./ShopItem";
import demoItems from "../components/demoItems"; // استدعاء الداتا التجريبية
import styles from "../styles/ShopSection.module.css";

export default function ShopSection() {
  return (
    <section className={styles.shop}>
      <div className="container">
        <h2 className={`sectionTitle secondcolor`}>عروضنا</h2>
        <div className="row">
          {demoItems.map((item) => (
            <div className="col-md-3" key={item.id}>
              <ShopItem {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
