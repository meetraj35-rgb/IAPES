import React, {
  useState,
  useEffect,
  useRef
} from "react";

import {
  NavLink,
  Link,
  useLocation
} from "react-router-dom";

import "bootstrap-icons/font/bootstrap-icons.css";
import "../Style/Meetraj/Header.css";

const groups = {
  modules: [
    ["Candidate Module", "/candidate-module", "people"],
    ["Intern Module", "/intern-module", "mortarboard"],
    ["Admin Module", "/admin", "grid"]
  ],

  resources: [
    ["How To Apply", "/how-to-apply", "file-earmark-text"],
    ["Gallery", "/gallery", "images"],
    ["FAQs", "/faqs", "question-circle"]
  ],

  login: [
    ["Intern Login", "/intern-login", "box-arrow-in-right"],
    ["Intern Register", "/intern-register", "person-plus"],
    ["Admin Login", "/admin-login", "shield-lock"]
  ]
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(null);

  

  const root = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    const outside = e => {
      if (root.current && !root.current.contains(e.target)) {
        setGroup(null);
        setOpen(false);
      }
    };

    const escape = e => {
      if (e.key === "Escape") {
        setGroup(null);
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setGroup(null);
  };



  const menu = (id, label) => (
    <div className="mr-nav-group">

      <button
        className={
          id === "login"
            ? "mr-login-button"
            : "mr-nav-link"
        }
        type="button"
        aria-expanded={group === id}
        aria-controls={"mr-menu-" + id}
        onClick={() =>
          setGroup(group === id ? null : id)
        }
      >
        {label}
        <i
          className="bi bi-chevron-down"
          aria-hidden="true"
        />
      </button>

      {group === id && (
        <div
          id={"mr-menu-" + id}
          className="mr-login-menu"
        >
          {groups[id].map(([name, path, icon]) => (
            <Link
              key={path}
              to={path}
              onClick={close}
              className="mr-dropdown-item"
            >
              <i
                className={"bi bi-" + icon}
                aria-hidden="true"
              />
              {name}
            </Link>
          ))}
        </div>
      )}

    </div>
  );

  return (
    <header className="mr-header" ref={root}>

      <div className="mr-navbar">

        <NavLink
          to="/"
          className="mr-brand"
          onClick={close}
        >
          <div>
            <strong>IAPES</strong>
            <small>Internship Management</small>
          </div>
        </NavLink>

        <button
          className="mr-menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mr-navigation"
          onClick={() => setOpen(!open)}
        >
          <i className={"bi bi-" + (open ? "x-lg" : "list")} />
        </button>

        <nav
          id="mr-navigation"
          aria-label="Main navigation"
          className={
            "mr-nav-links" +
            (open ? " mr-nav-open" : "")
          }
        >

          <NavLink
            to="/"
            end
            className="mr-nav-link"
            onClick={close}
          >
            Home
          </NavLink>

          {menu("modules", "Modules")}

          {menu("resources", "Resources")}

          <NavLink
            to="/about"
            className="mr-nav-link"
            onClick={close}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className="mr-nav-link"
            onClick={close}
          >
            Contact
          </NavLink>

          <div className="mr-nav-actions">

       

            {menu("login", "Login")}

          </div>
        </nav>
      </div>
    </header>
  );
}