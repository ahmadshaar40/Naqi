import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
      <>
    <section className={styles.footer}>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <a href="">
              <img src="/images/logo/logo.png" alt="logo" />
            </a>
            <div className={styles["footer-desc"]}>
              شركة النبع النقي للتجارة - السجل التجاري 1010450817 - الرقم الضريبي 310362058800003 2024-2018 © جميع الحقوق محفوظة - شركة النبع النقي للتجارة
            </div>

            <div className={styles["footer-social"]}>
              <div className={styles["footer-social-title"]}>تابعنا على</div>
              <ul className="">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <li key={i}>
                    <a href="" target="_blank">
                      <img src={`/images/footer/social/${i}.jpg`} alt={`social-${i}`} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="row">
              <div className="col-md-6">
                <div className={styles["footer-title"]}>رعاية العميل</div>
                <div className={styles["footer-ul"]}>
                  <ul>
                    <li><a href="#">حط رقمك</a></li>
                    <li><a href="#">الاسئلة الشائعة</a></li>
                    <li><a href="#">سياسة الضمان</a></li>
                    <li><a href="#">سياسة الاستبدال والاسترجاع</a></li>
                    <li><a href="#">سياسة التوصيل والتركيب</a></li>
                    <li><a href="#">شروط الاستخدام</a></li>
                    <li><a href="#">الشروط والاحكام للصيانة الفورية</a></li>
                  </ul>
                </div>
              </div>

              <div className="col-md-6">
                <div className={styles["footer-title"]}>عن نقي</div>
                <div className={styles["footer-ul"]}>
                  <ul>
                    <li><a href="#">عن الشركة</a></li>
                    <li><a href="#">الشهادة الضريبية</a></li>
                    <li><a href="#">فروع نقي</a></li>
                    <li><a href="#">شهادة توثيق التجارة الالكترونية</a></li>
                    <li><a href="#">التوظيف</a></li>
                  </ul>
                </div>

                <div className={styles["footer-title"]}>خدمات مابعد البيع</div>
                <div className={styles["footer-ul"]}>
                  <ul>
                    <li><a href="#">صيانة دورية أو خدمة</a></li>
                    <li><a href="#">الاسئلة الشائعة</a></li>
                    <li><a href="#">طلب صيانة طارئة</a></li>
                    <li><a href="#">شكوى</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className={styles["footer-last"]}>
              <div className={styles["footer-title"]}>حمل تطبيقنا من</div>
              <div className={styles["download-apps"]}>
                <ul>
                  <li>
                    <a href="#"><img src="/images/footer/downloads/google.png" alt="app1" /></a>
                  </li>
                  <li>
                    <a href="#"><img src="/images/footer/downloads/apple.png" alt="app2" /></a>
                  </li>
                </ul>
              </div>

              <div className={styles["footer-help"]}>
                <div className={styles["footer-title"]}>
                  للطلب والاستفسار أو للمساعدة اتصل الآن
                </div>
                <ul className="d-flex align-items-center gap-3">
                  <li>
                    <a href="Tel:920021500" target="_blank">920021500</a>
                  </li>
                  <li>
                    <a href="Tel:920021500" target="_blank">
                      <img src="/images/footer/tel.png" alt="phone" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  <section className={styles["footer-cards"]}>
<div className="container">
  <img src="/images/footer/cards.png" />
</div>
  </section>
  </>
  );
}
