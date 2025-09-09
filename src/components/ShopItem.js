// src/components/ShopItem.js
import Slider from "react-slick";
import styles from "../styles/ShopItem.module.css";

export default function ShopItem({ images, title, price, oldPrice, offer }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    customPaging: () => <div className={styles.dot}></div>,
    dotsClass: `slick-dots ${styles.dots}`,
  };

  return (
    <div className={styles.shopItem}>
      <div className={styles.shopImgs}>
         <a href="#" className={styles.shopFav}>
    <img src="/images/shop/fav.png" alt="favorite" />
  </a>

        {offer && <div className={styles.btnOffer}>{offer}</div>}
        <Slider {...settings}>
          {images.map((img, idx) => (
            <div key={idx} className={styles.carouselItem}>
              <img src={img} alt={`${title}-${idx}`} />
            </div>
          ))}
        </Slider>
      </div>

      <div className={styles.shopContent}>
        <div className={styles.shopItemTitle}>{title}</div>
        <div className={styles.shopItemPrice}>
          <span>{price}</span>
          <img src="/images/shop/currency.png" alt="currency" />
        </div>
        {oldPrice && (
          <div className={styles.shopItemOldPrice}>
            <span>{oldPrice}</span>
            <img src="/images/shop/currencyold.png" alt="currency" />
          </div>
        )}
        <a href="#" className={styles.btnShopCart}>
          <i className="fa fa-plus"></i>
          <i className="fa fa-shopping-cart"></i>
        </a>
      </div>
    </div>
  );
}
