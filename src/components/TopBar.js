import styles from '../styles/TopBar.module.css';
import { useState } from 'react';
export default function TopBar() {
    const [selectedCountry, setSelectedCountry] = useState({
    name: "السعودية",
    flag: "/images/flags/sa.png" 
  });
  const countries = [
    { name: "السعودية", flag: "../images/flags/sa.png" },
    { name: "الإمارات", flag: "../images/flags/ae.png" },
    { name: "البحرين", flag: "../images/flags/qa.png" },
  ];
  return (
    <section className={styles.TopBar }>
    <div className={`container`}>
      <div className="row align-items-center ">
        <div className="col-md-6">
   <ul className={`d-flex align-items-center ${styles.TopBarul}`}>
        <li>
          الدعم الفني
        </li>
        <li>
          <a href='Tel:920021500' target='_blank'>
 <span>920021500</span>
           <i className="fa-solid fa-phone me-2"></i> 
          </a>
         
          
        </li>
        <li>

        </li>
       </ul>
        </div>
        <div className="col-md-6">
        <div className="d-flex justify-content-end">
           <div className="dropdown">
                  <button
                    className={`btn dropdown-toggle d-flex align-items-center ${styles.btncountry}`}
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      src={selectedCountry.flag}
                      alt={selectedCountry.name}
                      width="20"
                      height="15"
                      className="me-2"
                    />
                    {selectedCountry.name}
                  </button>
               <ul className={`dropdown-menu dropdown-menu-start ${styles.dropdownMenuCustom}`}>
                    {countries.map((country) => (
                      <li key={country.name}>
                        <button
                          className="dropdown-item d-flex align-items-center"
                          onClick={() => setSelectedCountry(country)}
                        >
                          <img
                            src={country.flag}
                            alt={country.name}
                            width="20"
                            height="15"
                            className="me-2"
                          />
                          {country.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
        </div>
      
        </div>
      </div>
    </div>
    </section>
  );
}
