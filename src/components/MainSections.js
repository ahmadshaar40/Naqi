// src/components/MainSections.js
import SectionRequest from "./SectionRequest";
import SectionItem from "./SectionItem";
import styles from "../styles/MainSections.module.css";

export default function MainSections() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <div className="sectionTitle">
          <span>تسوق</span> بالأقسام
        </div>
        <div className="row">
          <div className="col-md-4">
            <SectionRequest
              subtitle="احصل على خصومات تزيد عن"
              percent="10%"
              desc="تقدر تقارن المنتجات مع الاخرى للتعرف على مميزات كل منتج و القيمة الأفضل"
              btnText="اطلب الأن"
              imgSrc="/images/sections/1.jpg"
            />
          </div>
          <div className="col-md-8">
            <div className="row">
              <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/1.png" title="العروض" />
              </div>
                 <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/2.png" title="اجهزة التحلية والبرادات" />
              </div>
                <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/3.png" title="منقيات الهواء" />
              </div>
                <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/4.png" title="صانعات الثلج والايسكريم" />
              </div>
                <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/5.png" title="أجهزة القهوة والمشروبات" />
              </div>
                <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/6.png" title="الرذاذ والضباب" />
              </div>
                <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/7.png" title="الدفايات والثلاجات" />
              </div>
                <div className="col-md-3">
                <SectionItem imgSrc="/images/sections/icons/8.png" title="قطع الغيار والاكسسوارات" />
              </div>
               
              {/* يمكن إضافة المزيد من SectionItem هنا */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
