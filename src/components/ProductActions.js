import { useState } from "react";
import styles from "../styles/ProductActions.module.css";

export default function ProductActions() {
  const [quantity, setQuantity] = useState(1);

  const decrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const increase = () => setQuantity(prev => prev + 1);

  return (
    <div className={styles.wrapper}>
      <div className={styles.qtyRow}>
        <button className={styles.qtyBtn} onClick={decrease} aria-label="decrease">-</button>
        <div className={styles.qtyValue}>{quantity}</div>
        <button className={styles.qtyBtn} onClick={increase} aria-label="increase">+</button>
      </div>

      <div className={styles.actionRow}>
        <button className={styles.addToCart}>
          <img src="/images/Products/cartIcon.png" alt="cart" />
          <span>أضف الى السلة</span>
        </button>
       
      </div>
      <div className={styles.actionRow}>
      <button className={styles.buyNow}>اشتر الآن</button>
      </div>
      <div className={styles.linksRow}>
        <button className={styles.linkBtn}>
          <img src="/images/Products/addTofavIcon.png" alt="fav" />
          <span>إضافة للمفضلة</span>
        </button>
        <button className={styles.linkBtn}>
          <img src="/images/Products/CompareIcon.png" alt="compare" />
          <span>قارن مع منتج آخر</span>
        </button>
      </div>
    </div>
  );
}


