import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../Style/Meetraj/Header.css";

const menus = [
  { id: "modules", title: "Modules", links: [
    { to: "/candidate-module", label: "Candidate Module", icon: "bi-people" },
    { to: "/intern-module", label: "Intern Module", icon: "bi-mortarboard" },
    { to: "/admin", label: "Admin Module", icon: "bi-shield-check" },
  ] },
  { id: "resources", title: "Resources", links: [
    { to: "/how-to-apply", label: "How to Apply", icon: "bi-file-earmark-text" },
    { to: "/faqs", label: "FAQs", icon: "bi-question-circle" },
    { to: "/gallery", label: "Gallery", icon: "bi-images" },
  ] },
];

function Header() {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [headerHeight, setHeaderHeight] = useState(80);
  const headerRef = useRef(null);
  const dropdownsRef = useRef(null);
  const closeMenu = useCallback(() => setOpenMenu(null), []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => setHeaderHeight(header.offsetHeight);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => { closeMenu(); }, [location.pathname, closeMenu]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    const handleOutside = (event) => {
      if (dropdownsRef.current && !dropdownsRef.current.contains(event.target)) closeMenu();
    };
    window.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, [closeMenu]);

  return (
    <>
      <header className="iap-new-header" ref={headerRef}>
        <nav className="iap-new-navbar" aria-label="Main navigation">
          <div className="iap-nav-left">
            <Link to="/" className="iap-nav-logo" aria-label="IAPES Home" onClick={closeMenu}>
              <img src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`} alt="" />
              <span className="iap-brand-name">IAPES<small>Internship System</small></span>
            </Link>
          </div>
          <div className="iap-nav-right" ref={dropdownsRef}>
            <NavLink to="/" end className="iap-nav-link" onClick={closeMenu}>Home</NavLink>
            <NavLink to="/about" className="iap-nav-link" onClick={closeMenu}>About</NavLink>
            <NavLink to="/contact" className="iap-nav-link" onClick={closeMenu}>Contact</NavLink>
            {menus.map((menu) => {
              const expanded = openMenu === menu.id;
              const active = menu.links.some(({ to }) => location.pathname === to || location.pathname.startsWith(`${to}/`));
              return (
                <div className="iap-resources-container" key={menu.id}>
                  <button
                    type="button"
                    className={`iap-nav-link iap-resources-button ${expanded || active ? "active" : ""}`}
                    aria-expanded={expanded}
                    aria-controls={expanded ? `iap-${menu.id}-dropdown` : undefined}
                    onClick={() => setOpenMenu((previous) => previous === menu.id ? null : menu.id)}
                  >
                    {menu.title}
                    <i className={expanded ? "bi bi-chevron-up" : "bi bi-chevron-down"} aria-hidden="true" />
                  </button>
                  {expanded && (
                    <div id={`iap-${menu.id}-dropdown`} className="iap-login-dropdown iap-resources-dropdown">
                      {menu.links.map(({ to, label, icon }) => (
                        <NavLink key={to} to={to} onClick={closeMenu}>
                          <i className={`bi ${icon}`} aria-hidden="true" /> {label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </header>
      <div className="iap-header-spacer" style={{ height: headerHeight }} aria-hidden="true" />
    </>
  );
}

export default Header;
