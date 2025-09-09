import styles from "../styles/CartButton.module.css";
import { FaShoppingCart } from "react-icons/fa";
import { useState } from "react";

export default function CartButton() {
  const [count, setCount] = useState(0); // مثال على عدد العناصر

  return (
    <a className={styles.btnCart}>
      <span className={styles.price}>00.00</span>
      <img src="/images/currency.png" alt="currency" className={styles.currencyIcon} />
      <span className={styles.cartIcon}>
        <FaShoppingCart />
        {count > -1 && <span className={styles.cartCount}>{count}</span>}
      </span>
    </a>
  );
}
