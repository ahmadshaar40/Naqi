import ShopItem from "./ShopItem";
import demoItems from "../components/demoItems"; // استدعاء الداتا التجريبية
import styles from "../styles/MainSections.module.css";

export default function MainCatProducts() {
  // هنا ممكن تقسيم الداتا إلى أقسام مختلفة بدل demoItems
  const waterDevices = demoItems.filter((item) => item.category === "water");
  const airPurifiers = demoItems.filter((item) => item.category === "air");
  const iceMakers = demoItems.filter((item) => item.category === "ice");

  const Section = ({ title, items }) => (
    <section className={styles.sections}>
      <div className="container">
        <div className={`mainbackspan sectionTitle`}>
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
    <>
      <Section title="أجهزة التحلية والبرادات" items={waterDevices} />
      <Section title="منقيات الهواء" items={airPurifiers} />
      <Section title="صانعات الثلج والآيس كريم" items={iceMakers} />
    </>
  );
}
