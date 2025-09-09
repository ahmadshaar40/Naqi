import styles from "../styles/Certificates.module.css";

const certificateItems = [
  {
    id: 1,
    img: "/images/certificates/1.jpg",
    title: "حاصل على شهادة الجودة لمراكز خدمة المستفيدين (حياك)",
  },
  {
    id: 2,
    img: "/images/certificates/2.jpg",
    title: " حاصل على نظام إدارة الجودة – الآيزو 2015-9001",
  },
  {
    id: 3,
    img: "/images/certificates/3.jpg",
    title: "حاصل على شهادة إدارة شكاوى العملاء – الآيزو 10002:2018 ",
  },
];

export default function Certificates() {
  return (
    <section className={styles.certificates}>
      <div className="container">
        <div className="row">
          {certificateItems.map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className={styles["certificate-item"]}>
                <img src={item.img} alt={item.title} />
                <div className={styles["certificate-title"]}>{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
