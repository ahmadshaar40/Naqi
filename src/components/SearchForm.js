import styles from "../styles/SearchForm.module.css";
import { FaSearch } from "react-icons/fa"; // Font Awesome icon

export default function SearchForm() {
  return (
    <form className={styles.searchForm}>
      <FaSearch className={styles.searchIcon} />
      <input
        type="text"
        className={styles.searchInput}
        placeholder="بحث"
      />
    </form>
  );
}
