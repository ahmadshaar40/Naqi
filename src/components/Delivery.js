// components/Delivery.js
import styles from "../styles/Delivery.module.css";

export default function Delivery() {
  return (
    <div className={styles.delivery}>
      <div className={styles.deliveryTitle}>
        توصيل <b>الرياض</b>
        <span className={styles.deliveryStatus}>متوفر</span>
      </div>

      <ul className="d-flex align-items-center">
        <li>
          <img src="/images/delivery/1.png" alt="delivery" />
        </li>
        <li>التوصيل</li>
        <li>
          <span>1399</span>
          <img src="/images/delivery/currency.png" alt="currency" />
        </li>
      </ul>

      <p>
        اختر الوقت والتاريخ المناسبين لك عند الشراء، علمًا أنه سيتم التوصيل
        خلال يومي عمل في المدن الرئيسية ومن 3- 4 في المدن البعيدة.
      </p>

      <a className={styles.deliveryMore} href="">
        اعرف اكثر عن طرق التوصيل
      </a>
    </div>
  );
}
