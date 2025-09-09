import { FaUser } from "react-icons/fa";
import styles from "../styles/UserLoginButton.module.css";

export default function UserLoginButton({ onClick }) {
  return (
    <button type="button" className={styles.userLoginButton} onClick={onClick} aria-haspopup="dialog" aria-label="فتح تسجيل الدخول">
      <FaUser />
      <span>تسجيل الدخول</span>
    </button>
  );
}
