import styles from "../styles/Rating.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";

export default function Rating({ rating = 4, reviews = 12 }) {
  const totalStars = 5;

  return (
    <ul className={styles.ratingList}>
      {/* النجوم */}
      <li className={styles.stars}>
        {[...Array(totalStars)].map((_, idx) => (
          <FontAwesomeIcon
            key={idx}
            icon={idx < rating ? solidStar : regularStar}
            className={idx < rating ? styles.starFilled : styles.star}
          />
        ))}
      </li>

      {/* رقم التقييم */}
      <li className={styles.ratingNumber}>({rating.toFixed(1)})</li>

      {/* عدد المراجعات */}
      <li className={styles.reviewCount}>{reviews} مراجعة</li>
    </ul>
  );
}
