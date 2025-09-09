import Slider from "react-slick";

import styles from "../styles/CustomCarousel.module.css";

export default function CustomCarousel() {
  const items = [
    "/images/slider/item1.jpg",
    "/images/slider/item2.jpg",
    "/images/slider/item3.jpg",
    "/images/slider/item4.jpg",
  ];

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
    <div className={styles.mainslider}>
     <div className='container '>
    <Slider {...settings}>
      {items.map((img, i) => (
        <div key={i} className={styles.carouselItem}>
          <img src={img} alt={`item-${i}`} />
        </div>
      ))}
    </Slider>
  </div>
  </div>
  );
}
