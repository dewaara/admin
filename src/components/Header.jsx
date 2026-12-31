import React, { useState, useEffect } from "react";

const navItems = [
  { href: "#home", label: "Home", icon: "fa-home" },
  { href: "#about", label: "About", icon: "fa-user" },
  { href: "#features", label: "Features", icon: "fa-star" },
  { href: "#pricing", label: "Pricing", icon: "fa-tag" },
  { href: "#salons", label: "Salons", icon: "fa-store" },
  { href: "#testimonials", label: "Testimonials", icon: "fa-comment" },
  { href: "#contact", label: "Contact", icon: "fa-phone" },
];

export default function Header({ isDarkTheme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const [hasShadow, setHasShadow] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("drawer-open");
    } else {
      document.body.classList.remove("drawer-open");
    }
    return () => document.body.classList.remove("drawer-open");
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handleScroll = () => {
      setHasShadow(window.scrollY > 30);

      const sections = document.querySelectorAll("main[id], section[id]");
      let current = "";
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 120) {
          current = section.id;
        }
      });

      if (current) {
        setActiveHash(`#${current}`);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (event, href, isDrawerLink = false) => {
    if (!href || !href.startsWith("#")) return;

    const section = document.querySelector(href);
    if (section) {
      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setActiveHash(href);
    if (isDrawerLink) {
      closeMenu();
    }
  };

  return (
    <>
      <header className={`glass-effect ${hasShadow ? "header-shadow" : ""}`}>
        <div className="logo">
          <img src="img/logo_image.png" className="logo-img" alt="SalonApp" />
          <span className="logo-text">SalonApp</span>
        </div>

        <nav id="desktopNav" aria-label="Desktop Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeHash === item.href ? "active" : ""}
              onClick={(e) => handleNavClick(e, item.href, false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button className="btn-admin">
            <i className="fas fa-lock"></i>
            <span>Admin Login</span>
          </button>

          <div className="lang-selector">
            <i className="fas fa-globe"></i>
            <span>EN</span>
            <i className="fas fa-chevron-down"></i>
          </div>

          <div className="theme-toggle" id="themeToggle" onClick={onToggleTheme}>
            <i className={`fas fa-sun ${!isDarkTheme ? "active" : ""}`}></i>
            <i className={`fas fa-moon ${isDarkTheme ? "active" : ""}`}></i>
          </div>

          <button className="btn-primary header-download">
            <i className="fas fa-download"></i>
            <span>Download App</span>
          </button>

          <button
            className={`hamburger-btn ${menuOpen ? "active" : ""}`}
            id="hamburgerBtn"
            aria-label="Navigation Menu"
            aria-controls="navMenu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={`fas ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>

        <nav
          id="navMenu"
          className={menuOpen ? "active" : ""}
          aria-label="Tablet and Mobile Navigation"
        >
          <div className="drawer-header">
            <h3>Menu</h3>
            <button
              id="closeMenu"
              className="close-menu"
              aria-label="Close Navigation Menu"
              onClick={closeMenu}
            >
              <i className="fas fa-xmark"></i>
            </button>
          </div>

          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeHash === item.href ? "active" : ""}
              onClick={(e) => handleNavClick(e, item.href, true)}
            >
              <i className={`fas ${item.icon}`}></i>
              <span>{item.label}</span>
              <i className="fas fa-chevron-right menu-arrow"></i>
            </a>
          ))}

          <hr />

          <a
            href="#download"
            className={`mobile-only ${activeHash === "#download" ? "active" : ""}`}
            onClick={(e) => handleNavClick(e, "#download", true)}
          >
            <i className="fas fa-download"></i>
            <span>Download App</span>
            <i className="fas fa-chevron-right menu-arrow"></i>
          </a>

          <a
            href="#register"
            className={`mobile-only ${activeHash === "#register" ? "active" : ""}`}
            onClick={(e) => handleNavClick(e, "#register", true)}
          >
            <i className="fas fa-store"></i>
            <span>Register Your Salon</span>
            <i className="fas fa-chevron-right menu-arrow"></i>
          </a>
        </nav>
      </header>

      <div
        id="menuOverlay"
        className={`menu-overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      ></div>
    </>
  );
}