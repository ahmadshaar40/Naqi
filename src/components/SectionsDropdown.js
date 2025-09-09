import { useState } from "react";
import styles from "../styles/TopBarDropdown.module.css";

export default function SectionsDropdown() {
  const [selectedSection, setSelectedSection] = useState("الأقسام");

  const sections = [
    "العروض",
    "أجهزة التحلية والبرادات",
    "منقيات الهواء",
    "صانعات الثلج والآيس كريم",
    "أجهزة القهوة والمشروبات",
     "الرذاذ والضباب",
      "الدفايات والثلاجات",
       "قطع الغيار والإكسسوارات",
        "أجهزة أخرى"
       
  ];

  return (
    <div className="dropdown">
      <button
        className={styles.dropdownCustom + " dropdown-toggle"}
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {selectedSection}
      </button>
      <ul className={`dropdown-menu ${styles.dropdownMenuCustom}`}>
        {sections.map((section) => (
          <li key={section}>
            <button
              className="dropdown-item"
              onClick={() => setSelectedSection(section)}
            >
              {section}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
