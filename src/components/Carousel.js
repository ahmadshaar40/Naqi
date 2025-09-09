import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import styles from '/styles';

export default function Carousel() {
  return (
    <Swiper
      modules={[Pagination]}
      spaceBetween={20}
      slidesPerView={3}
      pagination={{ clickable: true }}
    >
      <SwiperSlide><div className={styles.carouselItem}>Item 1</div></SwiperSlide>
      <SwiperSlide><div className={styles.carouselItem}>Item 2</div></SwiperSlide>
      <SwiperSlide><div className={styles.carouselItem}>Item 3</div></SwiperSlide>
      <SwiperSlide><div className={styles.carouselItem}>Item 4</div></SwiperSlide>
    </Swiper>
  );
}
