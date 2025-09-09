import styles from "../styles/PriceTag.module.css";

export default function PriceTag({ price, oldPrice, offer, currency , currency1, save }) {
  return (
    <div className={styles.proPrice}>
      <div className={styles.priceTitle}>
        سعر المنتج
      </div>
      <div className={styles.priceNew}>
        <span>{price}</span>
        <img src={currency} alt="currency" />
        <span>(شامل الضريبة)</span>
      </div>
      <div className={styles.oldPriceNew}>
        <span>{oldPrice}</span>
        <span>وفر {save}</span>
 <img src={currency1} alt="currency" />
      </div>
      {offer && <div className={styles.offerNew}>{offer}</div>}
    </div>
  );
}
