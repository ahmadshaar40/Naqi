import Link from 'next/link';
import styles from '../styles/Navbar.module.css';
import { useState } from 'react';
import SectionsDropdown from "../components/SectionsDropdown";
import SearchForm from "../components/SearchForm";
import UserLoginButton from "./UserLoginButton";
import LoginPanel from "./LoginPanel";
import CartButton from "./CartButton";
export default function Navbar() {
   const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);
     const [panelOpen, setPanelOpen] = useState(false);

  const togglePanel = () => setPanelOpen(!panelOpen);
  const closePanel = () => setPanelOpen(false);
  return (
   <nav className={styles.navbar}>
        <div className='container '>

  <div className={`d-flex justify-content-between align-items-center ${styles.navbaritems}`}>
 <div className={styles.logo}>
   <img src='../images/logo/logo.png' />
        </div>
         <button
          className={styles.mobileMenuButton}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          &#9776; {/* رمز الهامبرغر */}
        </button>
          <SectionsDropdown />
           <SearchForm />
              <UserLoginButton onClick={togglePanel} />
                <CartButton />
         <ul className={`${styles.hidden} ${styles.navLinks} ${menuOpen ? styles.navActive : ''}`}>
          <li>
            <Link href="/" legacyBehavior>
              <a onClick={() => setMenuOpen(false)}>Home</a>
            </Link>
          </li>
          <li>
            <Link href="/about" legacyBehavior>
              <a onClick={() => setMenuOpen(false)}>About Us</a>
            </Link>
          </li>
        </ul>
  </div>
         
         
        
        </div>
       
         <LoginPanel open={panelOpen} onClose={closePanel} />
       
      </nav>
      
  );
}
