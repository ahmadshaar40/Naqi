import { useState } from "react";
import styles from "../styles/ProductSpecifications.module.css";
import demoItems from "../components/demoItems";
import ShopItem from "./ShopItem";
import tabs from "./tabs";

export default function ProductSpecifications() {
  const [active, setActive] = useState(tabs[0]);

  function Overview() {
    return (
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-7 order-lg-1">
            <div className={styles.descriptionCard}>
              <h3 className={styles.title}>نظره عامة على المنتج</h3>
              <p className={styles.paragraph}>فلتر مياه منزلي صحي وآمن بست مراحل ترشيح ينتج 75 جالون يومياً.</p>
              <p className={styles.paragraph}>المرحلة الأولى: فلتر قطني لإزالة الشوائب. المرحلة الثانية: كربون حبيبي لإزالة الكلور والروائح. المرحلة الثالثة: كربون صلب 1 ميكرون.</p>
              <p className={styles.paragraph}>المرحلة الرابعة: غشاء RO لإزالة الأملاح والمعادن الثقيلة. المرحلة الخامسة: بوست كربون لتحسين الطعم. المرحلة السادسة: إضافة معادن للمذاق.</p>
            </div>
          </div>
          <div className="col-lg-5 order-lg-2">
            <div className={styles.specsCard}>
              <h3 className={styles.tableTitle}>مواصفات المنتج</h3>
              <div className={styles.table}>
                {Array.from({ length: 14 }).map((_, idx) => (
                  <div key={idx} className={styles.row}>
                    <div className={styles.cellLabel}></div>
                    <div className={styles.cellValue}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function Gallery() {
    return (
      <div className={styles.gallerySection}>
        <div className="container">
          <h2 className={styles.galleryTitle}>تصميم عصري ووظائف ذكية</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureItem}>
              <img src="/images/Products/galonIcon.png" alt="galon" className={styles.featureIcon} />
              <div className={styles.featureTitle}>75 جالون</div>
              <div className={styles.featureSubtitle}>السعة الكلية اليومية</div>
            </div>
            <div className={styles.featureItem}>
              <img src="/images/Products/CleanWaterIcon.png" alt="clean" className={styles.featureIcon} />
              <div className={styles.featureTitle}>10 لتر في الساعة</div>
              <div className={styles.featureSubtitle}>قدرة تنقية 10 لتر في الساعة</div>
            </div>
            <div className={styles.featureItem}>
              <img src="/images/Products/balanceIcon.png" alt="balance" className={styles.featureIcon} />
              <div className={styles.featureTitle}>10 كيلوجرام</div>
              <div className={styles.featureSubtitle}>وزن خفيف يسهل نقله</div>
            </div>
          </div>
          <div className={styles.galleryImages}>
            <img src="/images/Products/5YearsImage.png" alt="5 years service" className={styles.galleryImg} />
            <div className={styles.spacer}></div>
            <img src="/images/Products/filterWaterImage.png" alt="filter water" className={styles.galleryImg} />
          </div>
          <div className="container">
          <div className={styles.splitRow}>
            <div className="row g-2 align-items-center">
              <div className="col-lg-6 order-lg-1">
              <div className={styles.splitText}>
                  <p className={styles.paragraph}>فلتر مياه نقي ديجيتال سوبر جهاز تحليه منزلي صحي وآمن يركب بالمطبخ تحت المجلي يغنيك عن شراء القوارير المعبأة، مكون من 6 مراحل ينتج 75 جالون خلال اليوم الواحد ما يعادل 16 قارورة</p>
                  <p className={styles.paragraph}>مراحل الفلترة:</p>
                  <p className={styles.paragraph}>المرحلة الأولي (الفلتر القطني) تتكون من شمعة قطنية مصنوعة من مادة البولي بروبلين تنقي حتى 5 ميكرون حيث تعمل على إزالة الشوائب الصلبة مثل الرمل والطين والطحالب والصدأ.</p>
                  <p className={styles.paragraph}>المرحلة الثانية (الكربون الحبيبي) مصنوع من الكربون المنشط حراريا ووظيفته إزالة الغازات الذائبة ومعالجة المياه من المواد الغير مرغوبة مثل الكلور والطعم والرائحة واللون.</p>
                
                </div>

              </div>
              <div className="col-lg-6 order-lg-2">
       
              <img src="/images/Products/machen.png" alt="machine" className={styles.splitImg} />

              </div>

            </div>
          </div>


        </div>
      
        <div className={styles.fullWidthText}>
          <div className={styles.fullWidthInner}>
     
            <p>فلتر مياه نقي ديجيتال سوبر جهاز تحليه منزلي صحي وآمن يركب بالمطبخ تحت المجلي يغنيك عن شراء القوارير المعبأة، مكون من 6 مراحل ينتج 75 جالون خلال اليوم الواحد ما يعادل 16 قارورة</p>
            <p>مراحل الفلترة:</p>
            <p>المرحلة الأولي (الفلتر القطني) تتكون من شمعة قطنية مصنوعة من مادة البولي بروبلين تنقي حتى 5 ميكرون حيث تعمل على إزالة الشوائب الصلبة مثل الرمل والطين والطحالب والصدأ.</p>
            <p>المرحلة الثانية (الكربون الحبيبي) مصنوع من الكربون المنشط حرارياً ووظيفته إزالة الغازات الذائبة ومعالجة المياه من المواد الغير مرغوبة مثل الكلور والطعم والرائحة واللون.</p>
          </div>
        </div>
        
        <div className={styles.tripleGrid}>
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className={styles.tripleCard}>
                    <img src="/images/Products/machen.png" alt="machine" className={styles.splitImg} /> 
              
               
              </div>
            ))}
            </div>
         
          <div className={styles.fullWidthInner}>
            <p>فلتر مياه نقي ديجيتال سوبر جهاز تحليه منزلي صحي وآمن يركب بالمطبخ تحت المجلي يغنيك عن شراء القوارير المعبأة، مكون من 6 مراحل ينتج 75 جالون خلال اليوم الواحد ما يعادل 16 قارورة</p>
            <p>مراحل الفلترة:</p>
            <p>المرحلة الأولي (الفلتر القطني) تتكون من شمعة قطنية مصنوعة من مادة البولي بروبلين تنقي حتى 5 ميكرون حيث تعمل على إزالة الشوائب الصلبة مثل الرمل والطين والطحالب والصدأ.</p>
            <p>المرحلة الثانية (الكربون الحبيبي) مصنوع من الكربون المنشط حرارياً ووظيفته إزالة الغازات الذائبة ومعالجة المياه من المواد الغير مرغوبة مثل الكلور والطعم والرائحة واللون.</p>
          </div>
          </div>
          <div className={styles.videoBanner}>
            <img src='/images/Products/VideoImage.png' alt='video' className={styles.fullWidthBanner} />
            <img src='/images/Products/VideoIconImage.png' alt='play video' className={styles.videoIcon} />
          </div>
          <div className ="container">
<div className="row">
  <h2 style={{padding: '20px' , marginBottom: '20px'}}>
  حاصل على أعلى شهادات الجودة في العالم
  </h2>
  <div className={styles.certificatesRow}>
    <img src='/images/Products/waterQualityImage.png' alt='waterQuality'  />
    <img src='/images/Products/nsfimage.png' alt='nsfimage'  />
    <img src='/images/Products/ceImage.png' alt='waterQuality'  />
  </div>

  <p >
    * لمشاهدة الشهادة قم بالضغط على الصورة فقط
  </p>
</div>
      </div>
      </div>
      
    );
  }

  function Ratings() {
    return (
      <div className="container">
     
        <div className="row">
          <div className="  text-center">
            <h2>تصميم عصري ووظائف ذكية</h2>
            <p>
            تبريد فائق وكفاءة عالية في توفير المياه الباردة، مبرد كلاس برو يمنحك التوازن المثالي بين الراحة المطلقة
<br />
<span>والجودة العالية</span>

              
            </p>
          </div>
        </div>
<div className="row justify-content-center">
  <div className="col-md-6">
    <div className={styles.ratingImages}>
      <img src="/images/Products/filterWaterImage.png" alt="filter" className={styles.ratingImage} />
      <img src="/images/Products/5YearsImage.png" alt="5 years" className={styles.ratingImage} />
    </div>
  </div>
</div>


<div className="row justify-content-center">
  <div className="col-md-6">
    <div className={styles.ratingImages}>
      <div className={styles.ratingTextCard}>
        <h3 className={styles.ratingTextHeader}>فلتر مياه نقي ديجيتال سوبر 0جهاز تحليه منزلي صحي وآمن</h3>
        <p className={styles.ratingText}>يركب بالمطبخ تحت المجلي يغنيك عن شراء القوارير المعبأة، مكون من 6 مراحل ينتج 75 جالون خالل اليوم الواحد ما يعادل 16 قارورة</p>
      </div>
      
      <img src="/images/Products/WaterGlassess.png" alt="5 years" className={styles.ratingImage} />
    </div>
  </div>
</div>
      </div>
    );
  }

  return (
    <div>
      <div className={styles.toolbarBar}>
        <div className={styles.tabs}>
          {tabs.map((label) => (
            <button
              key={label}
              type="button"
              className={`${styles.tab} ${active === label ? styles.tabActive : ""}`}
              onClick={() => setActive(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {active === "معرض الصور" ? <Gallery /> : active === "التقييمات" ? <Ratings /> : <Overview />}
      <h2 className={styles.h2}>منتجات مشابهة</h2>
      <div className={styles.SameProduct}>
        <div className="row">
          {demoItems.map((item) => (
            <div className="col-md-3" key={item.id}>
              <ShopItem {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



