import styles from "../styles/SubscribeBox.module.css";

export default function SubscribeBox() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}> 
        <div className={styles.title}>اشترك لتصلك اخر العروض و احدث المنتجات</div>
        <div className={styles.inputRow}>
          <input className={styles.input} placeholder="ادخل عنوان بريدك الإلكتروني" />
        </div>
        <button className={styles.button}>اشترك</button>
      </div>
    </div>
  );
}


