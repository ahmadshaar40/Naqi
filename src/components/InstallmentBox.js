import styles from "../styles/InstallmentBox.module.css";

export default function InstallmentBox() {
  return (
    <div className={styles.installment}>
      <div className={styles.installmentTitle}>قسطها على كيفك</div>
      <div className="row">
        <div className="col-md-6">
          <div className={styles.installmentItem}>
            <img src="/images/Products/installment/1.png" alt="installment-plan-1" />
             <div className={styles.installmentDesc}>
            قسمها حتى 12 دفعة، بدون رسوم تأخير، متوافقة مع الشريعة الإسلامية
          </div>
  <a className={styles.installmentBtn} href="#">
            اعرف المزيد
          </a>
          </div>
         
        
        </div>
        <div className="col-md-6">
          <div className={styles.installmentItem}>
            <img src="/images/Products/installment/2.png" alt="installment-plan-2" />
              <div className={styles.installmentDesc}>
            قسمها على اربع دفعات <b>350</b> بدون فوائد
          </div>
          <a className={styles.installmentBtn} href="#">
            اعرف المزيد
          </a>
          </div>
        
        </div>
      </div>
    </div>
  );
}
