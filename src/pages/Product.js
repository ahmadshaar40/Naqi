import Layout from '../components/Layout';
import Breadcrumb from '../components/Breadcrumb';
import dynamic from "next/dynamic";
import styles from "../styles/Product.module.css";
import Rating from "../components/Rating";
import PriceTag from "../components/PriceTag";
import InstallmentBox from "../components/InstallmentBox";
import Delivery from "@/components/Delivery";
import ProductActions from "@/components/ProductActions";
import ProductSpecifications from "@/components/ProductSpecifications";
import SubscribeBox from '@/components/SubscribeBox';
const ProductCarousel = dynamic(
  () => import("../components/ProductCarousel"),
  { ssr: false }
);

export default function Product() {
  const breadcrumbItems = [
    { name: "أجهزة التحلية والبرادات", href: "/water-devices" },
    { name: "برادة نقي", href: "#" },
  ];

  const images = [
    "/images/products/1.jpg",
    "/images/products/2.jpg",
    "/images/products/3.jpg",
    "/images/products/4.jpg",
    "/images/products/5.jpg",
    "/images/products/6.jpg",
  ];

  return (
    <Layout>
      <Breadcrumb items={breadcrumbItems} />

      <section className={styles.products}>
        <div className='container'>
  <div className="row">
           <div className="col-md-6">
            <div className={styles.proimgs}>
  <ProductCarousel images={images} />
            </div>
          
          </div>
          <div className="col-md-6">
           <div className={styles.productsubtitle}>
            أجهزة التحلية والبرادات
           </div>
           <div className={styles.producttitle}>
            فلتر مياه نقي ديجيتال سوبر + 75 جالون
           </div>
                 <Rating rating={4} reviews={12} />
<PriceTag
  price={1399}
  oldPrice={1600}
  save={201}
  currency="/images/products/currency.png"
    currency1="/images/products/currency1.png"
  offer="15% خصم"
/>
      <InstallmentBox />
   <Delivery />
   <ProductActions 
     onAddToCart={(qty) => alert(`تمت إضافة ${qty} للسلّة`)}
     onBuyNow={(qty) => alert(`شراء الآن: كمية ${qty}`)}
   />

 
          </div>
       
        
      
        </div>
          
        </div>
      
      </section>
      <ProductSpecifications />
      <SubscribeBox />
    </Layout>
                      

  );
}
