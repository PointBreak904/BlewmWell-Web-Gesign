import React, { useState, useRef } from 'react';
import './header.css';
import BlewmLogo from "../assets/blewmlogo.webp";

const menuItems = [
  { label: "IV Therapy", children: ["Coming Soon"] },
  { label: "IM Therapy", children: ["Coming Soon"] },
  { label: "Test Kits", children: ["Coming Soon"] },
  { label: "Lifestyle Medications", children: ["Vitamins", "Peptides", "Weight Loss"] },
  { label: "Learn More", children: ["Packages", "Gift Cards", "FAQs", "Contact"] },
  { label: "Concierge Medicine" },
  { label: "About" }
];

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobile, setOpenMobile] = useState(null);
  const timeoutRef = useRef(null);

  const showDropdown = (label) => {
    clearTimeout(timeoutRef.current);
    setOpenDropdown(label);
  };

  const hideDropdown = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 200);
  };

  const toggleMobile = (label) => {
    setOpenMobile(openMobile === label ? null : label);
  };

  const Dropdown = ({ item }) => {
    const isOpen = openDropdown === item.label;

    const handleChildClick = (child) => {
      // Scroll to Contact section if clicked
      if (child === "Contact") {
        const section = document.getElementById("contact-wrapper");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }
      // Close desktop dropdown after click
      setOpenDropdown(null);
    };

    return (
      <li
        className="menu-item"
        onMouseEnter={() => showDropdown(item.label)}
        onMouseLeave={hideDropdown}
      >
        <button className="dropdown-btn">
          {item.label}
          {item.children && (
            <svg
              className={`arrow ${isOpen ? "open" : ""}`}
              width="20"
              height="20"
              viewBox="0 0 24 24"
            >
              <path fill="currentColor" d="M7 10l5 5 5-5H7z" />
            </svg>
          )}
        </button>

        {isOpen && item.children && (
          <div className="mega-dropdown">
            <ul className="dropdown">
              {item.children.map(child => (
                <li
                  key={child}
                  className="dropdown-item"
                  onClick={() => handleChildClick(child)}
                  title={["Vitamins", "Peptides", "Weight Loss", "Packages", "Gift Cards", "FAQs"].includes(child) ? "Coming Soon" : ""}
                >
                  {child}
                </li>
              ))}
            </ul>
          </div>
        )}

      </li>
    );
  };


  return (
    <div className="header">
      <img
        src={BlewmLogo}
        alt="Blewm Logo"
        className="logo"
        onClick={() => {
          const heroSection = document.getElementById("hero-wrapper");
          if (heroSection) {
            heroSection.scrollIntoView({ behavior: "smooth" });
          }
        }}
      />


      {/* DESKTOP MENU */}
      <ul className="menu">
        {menuItems.map(item => (
          item.children ? (
            <Dropdown key={item.label} item={item} />
          ) : (
            <li 
              key={item.label} 
              className="static-item"
              title={item.label === "Concierge Medicine" ? "Coming Soon" : ""}
              onClick={() => {
                if (item.label === "About") {
                  const section = document.getElementById("about-wrapper");
                  if (section) section.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {item.label}
            </li>

          )
        ))}
      </ul>


      {/* OVERLAY BACKDROP */}
      <div className={`menu-overlay ${mobileOpen ? "show" : ""}`} onClick={() => setMobileOpen(false)}></div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <img src={BlewmLogo} className="mobile-logo" />

        <button className="book-now-btn">Book now!</button>

        {/* MOBILE ACCORDION */}
        <ul className="mobile-nav">
          {menuItems.map(item => (
            <li
              key={item.label}
              className="mobile-item"
              onClick={() => {
                if (item.children) {
                  toggleMobile(item.label);
                } else if (item.label === "About") {
                  const section = document.getElementById("about-wrapper");
                  if (section) section.scrollIntoView({ behavior: "smooth" });
                  setMobileOpen(false); // close mobile menu after scroll
                }
              }}
            >

              <div className="mobile-label">
                {item.label}

                {item.children && (
                  <svg
                    className={`mobile-arrow ${openMobile === item.label ? "open" : ""}`}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                  >
                    <path fill="currentColor" d="M7 10l5 5 5-5H7z" />
                  </svg>
                )}
              </div>

              {item.children && (
                <ul className={`mobile-submenu ${openMobile === item.label ? "show" : ""}`}>
                  {item.children.map(sub => (
                    <li
                      key={sub}
                      title={["Vitamins", "Peptides", "Weight Loss", "Packages", "Gift Cards", "FAQs"].includes(sub) ? "Coming Soon" : ""}
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              )}

            </li>
          ))}
        </ul>
      </div>

      <button id="book-now-btn" className="book-now-btn" title="Coming Soon">
        Book now!
      </button>

      {/* BURGER MENU */}
      <div className={`burger ${mobileOpen ? "open" : ""}`} onClick={() => setMobileOpen(!mobileOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </div>

    </div>
  );
};

export default Header;
