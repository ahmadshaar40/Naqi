import styles from "../styles/Breadcrumb.module.css";
import Link from "next/link";
import { FaChevronLeft } from "react-icons/fa";

export default function Breadcrumb({ items = [] }) { // ← هنا
  return (
    <nav className={styles.breadcrumb}>
      <div className="container">
  <ul>
        <li>
          <Link href="/">الرئيسية</Link>
          {items.length > 0 && <FaChevronLeft className={styles.arrow} />}
        </li>
        {items.map((item, idx) => (
          <li key={idx}>
            <Link href={item.href}>{item.name}</Link>
            {idx !== items.length - 1 ? (
              <FaChevronLeft className={styles.arrow} />
            ) : (
              <FaChevronLeft className={styles.lastIcon} />
            )}
          </li>
        ))}
      </ul>
      </div>
    
    </nav>
  );
}
