import { useEffect } from "react";
import styles from "../styles/LoginPanel.module.css";

export default function LoginPanel({ open, onClose }) {
  // إغلاق بالـ Escape و lock scroll
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prevOverflow || "";
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow || "";
    };
  }, [open, onClose]);

  return (
    <>
      {/* Overlay: يغطي الشاشة ويغلق عند النقر */}
      <div
        className={`${styles.overlay} ${open ? styles.show : ""}`}
        onClick={onClose}
        aria-hidden={open ? "false" : "true"}
      />

      {/* Side panel */}
      <aside
        id="login-panel"
        className={`${styles.sidePanel} ${open ? styles.show : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="لوحة تسجيل الدخول"
      >
        {/* Header */}
        <div className={styles.sidePanelHeader}>
          <div className={styles.headerTitle}>تسجيل الدخول</div>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="إغلاق">
            &times;
          </button>
        </div>

        {/* Body (dir rtl) */}
        <div className={styles.sidePanelBody} dir="rtl">
          <form className={styles.form} onSubmit={(e) => { e.preventDefault(); /* ضع هنا منطق التسجيل */ }}>
            <label className={styles.label}>
              اسم المستخدم
              <input className={styles.input} type="text" name="username" required />
            </label>

            <label className={styles.label}>
              كلمة المرور
              <input className={styles.input} type="password" name="password" required />
            </label>

            <button type="submit" className={styles.submitBtn}>دخول</button>

            <div className={styles.loginActions}>
              <label className={styles.remember}>
                <input type="checkbox" /> تذكرني
              </label>
              <a className={styles.forgot} href="#">نسيت كلمة المرور؟</a>
            </div>
          </form>

          <div className={styles.registerSection}>
            <span className={styles.registerText}>ليس مسجل بعد؟</span>
            <button type="button" className={styles.registerButton}>تسجيل</button>
          </div>
        </div>

        
      </aside>
    </>
  );
}
