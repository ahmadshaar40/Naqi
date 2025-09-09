
import Slider from "react-slick";
import styles from "../styles/ProductCarousel.module.css";
import { useState, useRef, useEffect } from "react";

export default function ProductCarousel({ images }) {
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);

  const slider1 = useRef(null);
  const slider2 = useRef(null);

  useEffect(() => {
    setNav1(slider1.current);
    setNav2(slider2.current);
  }, []);

  const mainSettings = {
    asNavFor: nav2,
    ref: slider1,
    arrows: false,
    fade: true,
    rtl: false,
  };

  const thumbSettings = {
    asNavFor: nav1,
    ref: slider2,
    slidesToShow: images.length >= 5 ? 5 : images.length,
    swipeToSlide: true,
    focusOnSelect: true,
    vertical: true,
    arrows: false,
    rtl: false,
  };

  return (
    <div className={styles.carouselWrapper}>
      <div className={styles.mainImage}>
        <Slider {...mainSettings}>
          {images.map((img, idx) => (
            <div key={idx} className={styles.promain}>
              <img src={img} alt={`product-${idx}`} />
            </div>
          ))}
        </Slider>
      </div>

      <div className={styles.thumbImages}>
        <Slider {...thumbSettings}>
          {images.map((img, idx) => (
            <div key={idx} className={styles.thumbSlide}>
              <img src={img} alt={`thumb-${idx}`} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}