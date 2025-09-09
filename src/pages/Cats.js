import Layout from '../components/Layout';
import ShopItem from "../components/ShopItem";
import demoItems from "../components/demoItems"; 
import styles from "../styles/Cats.module.css";
import mainStyles from "../styles/MainSections.module.css";
import Certificates from "../components/Certificates";
export default function Cats() {
  const waterDevices = demoItems.filter((item) => item.category === "water");

  const Section = ({ title, items }) => (
    <section className={mainStyles.sections}>
      <div className="container">
        <div className="mainbackspan sectionTitle">
          <span>قسم</span> {title}
        </div>
        <div className="row">
          {items.map((item) => (
            <div className="col-md-3" key={item.id}>
              <ShopItem {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <Layout>
      <section className={styles["inner-img"]}>
        <div className="container">
          <img src="/images/cats/1.jpg" alt="تصنيف" />
        </div>
      </section>

      {/* عرض المنتجات مع الكاروسيل الخاص بكل منتج */}
      <Section title="أجهزة التحلية والبرادات" items={waterDevices} />
            <Certificates />
    </Layout>
  );
}
