import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "../Style/Meetraj/Header.css";
import supabase from "../config/supabase";

function Header() {

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // Authentication State

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  // Header Height

  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(80);


  // Automatically Detect Login and Logout

  useEffect(() => {

    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {

        setUser(session?.user || null);
        setAuthLoading(false);

        if (
          event === "SIGNED_IN" ||
          event === "SIGNED_OUT"
        ) {
          setLoginOpen(false);
        }

      }
    );

    return () => {
      data.subscription.unsubscribe();
    };

  }, []);


  // Automatically Calculate Header Height

  useEffect(() => {

    const header = headerRef.current;

    if (!header) return;

    function updateHeight() {
      setHeaderHeight(header.offsetHeight);
    }

    updateHeight();

    const observer = new ResizeObserver(updateHeight);

    observer.observe(header);

    return () => observer.disconnect();

  }, []);


  // Close All Menus

  function closeMenu() {

    setMenuOpen(false);
    setModulesOpen(false);
    setResourcesOpen(false);
    setLoginOpen(false);

  }


  // Logout Function

  async function handleLogout() {

    setLogoutLoading(true);

    try {

      const { error } = await supabase.auth.signOut({
        scope: "local"
      });

      if (error) {
        throw error;
      }

      setUser(null);

      closeMenu();

      navigate("/", { replace: true });

    } catch (error) {

      alert(error.message);

    } finally {

      setLogoutLoading(false);

    }

  }


  // Close Menu Using Escape Key

  useEffect(() => {

    function handleEscape(e) {

      if (e.key === "Escape") {
        closeMenu();
      }

    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };

  }, []);


  return (
    <>

      {/* Fixed Main Header */}

      <header
        className="iap-new-header"
        ref={headerRef}
      >

        <nav className="iap-new-navbar">

          {/* Left Side */}

          <div className="iap-nav-left">

            <button
              type="button"
              className="iap-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => {

                setMenuOpen(!menuOpen);
                setLoginOpen(false);

              }}
            >
              <i className="bi bi-list"></i>
            </button>

            <Link
              to="/"
              className="iap-nav-logo"
              onClick={closeMenu}
            >
              <img
                src="/images/iapes-logo.png"
                alt="IAPES Logo"
              />
            </Link>

          </div>


          {/* Right Side */}

          <div className="iap-nav-right">

            <NavLink
              to="/"
              end
              className="iap-nav-link"
              onClick={closeMenu}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className="iap-nav-link"
              onClick={closeMenu}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className="iap-nav-link"
              onClick={closeMenu}
            >
              Contact
            </NavLink>


            {/* Login and Profile Section */}

            <div className="iap-login-container">

              {authLoading ? (

                <div
                  className="iap-auth-loading"
                  role="status"
                  aria-label="Checking login session"
                >
                  <i className="bi bi-arrow-repeat"></i>
                </div>

              ) : user ? (

                /* After Login */

                <>

                  {/* Only Profile Icon */}

                  <button
                    type="button"
                    className="iap-profile-icon"
                    aria-label="My Account"
                    aria-expanded={loginOpen}
                    onClick={() => {

                      setLoginOpen(!loginOpen);
                      setMenuOpen(false);

                    }}
                  >

                    {user.user_metadata?.avatar_url ||
user.user_metadata?.picture ? (

  <img
    className="iap-google-avatar"
    src={
      user.user_metadata?.avatar_url ||
      user.user_metadata?.picture
    }
    alt="Profile"
    referrerPolicy="no-referrer"
  />

) : (

  <span className="iap-email-avatar">
    {user.email?.charAt(0).toUpperCase() || "U"}
  </span>

)}

                  </button>


                  {/* Profile Dropdown */}

                  {loginOpen && (

                    <div className="iap-login-dropdown iap-profile-dropdown">

                      <div className="iap-profile-details">

                        <h4>My Account</h4>

                        <p>{user.email}</p>

                        <span className="iap-account-status">
                          <i className="bi bi-check-circle-fill"></i>
                          Logged In
                        </span>

                      </div>


                      {/* Logout Button */}

                      <button
                        type="button"
                        className="iap-profile-logout"
                        onClick={handleLogout}
                        disabled={logoutLoading}
                      >

                        <i className="bi bi-box-arrow-right"></i>

                        {logoutLoading
                          ? "Logging out..."
                          : "Logout"}

                      </button>

                    </div>

                  )}

                </>

              ) : (

                /* Before Login */

                <>

                  <button
                    type="button"
                    className="iap-login-button"
                    aria-expanded={loginOpen}
                    onClick={() => {

                      setLoginOpen(!loginOpen);
                      setMenuOpen(false);

                    }}
                  >

                    Login

                    <i
                      className={
                        loginOpen
                          ? "bi bi-chevron-up"
                          : "bi bi-chevron-down"
                      }
                    ></i>

                  </button>


                  {/* Login Dropdown */}

                  {loginOpen && (

                    <div className="iap-login-dropdown">

                      <Link
                        to="/intern-login"
                        onClick={closeMenu}
                      >
                        <i className="bi bi-person"></i>
                        Intern Login
                      </Link>

                      <Link
                        to="/intern-register"
                        onClick={closeMenu}
                      >
                        <i className="bi bi-person-plus"></i>
                        Intern Register
                      </Link>

                      <Link
                        to="/admin-login"
                        onClick={closeMenu}
                      >
                        <i className="bi bi-shield-lock"></i>
                        Admin Login
                      </Link>

                    </div>

                  )}

                </>

              )}

            </div>

          </div>

        </nav>

      </header>


      {/* Automatic Header Spacing */}

      <div
        className="iap-header-spacer"
        style={{ height: headerHeight }}
        aria-hidden="true"
      ></div>


      {/* Sidebar Backdrop */}

      {menuOpen && (

        <div
          className="iap-sidebar-overlay"
          onClick={closeMenu}
        ></div>

      )}


      {/* Left Sidebar */}

      <aside
        className={`iap-nav-sidebar ${
          menuOpen ? "iap-sidebar-open" : ""
        }`}
        aria-label="Modules and resources"
        aria-hidden={!menuOpen}
      >

        {/* Sidebar Heading */}

        <div className="iap-sidebar-heading">

          <div className="iap-sidebar-brand">

            <img
              src="/images/iapes-logo.png"
              alt="IAPES"
            />

            <h3>IAPES</h3>

          </div>

          <button
            type="button"
            className="iap-sidebar-close"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <i className="bi bi-x-lg"></i>
          </button>

        </div>


        {/* Sidebar Content */}

        <div className="iap-sidebar-content">

          <p className="iap-sidebar-label">
            MAIN MENU
          </p>


          {/* Modules Menu */}

          <button
            type="button"
            className="iap-sidebar-button"
            aria-expanded={modulesOpen}
            onClick={() => setModulesOpen(!modulesOpen)}
          >

            <i className="bi bi-grid"></i>

            <span>Modules</span>

            <i
              className={
                modulesOpen
                  ? "bi bi-chevron-up"
                  : "bi bi-chevron-down"
              }
            ></i>

          </button>

          {modulesOpen && (

            <div className="iap-sidebar-submenu">

              <NavLink
                to="/candidate-module"
                onClick={closeMenu}
              >
                <i className="bi bi-people"></i>
                Candidate Module
              </NavLink>

              <NavLink
                to="/intern-module"
                onClick={closeMenu}
              >
                <i className="bi bi-mortarboard"></i>
                Intern Module
              </NavLink>

              <NavLink
                to="/admin"
                onClick={closeMenu}
              >
                <i className="bi bi-shield-check"></i>
                Admin Module
              </NavLink>

            </div>

          )}


          {/* Resources Menu */}

          <button
            type="button"
            className="iap-sidebar-button"
            aria-expanded={resourcesOpen}
            onClick={() =>
              setResourcesOpen(!resourcesOpen)
            }
          >

            <i className="bi bi-book"></i>

            <span>Resources</span>

            <i
              className={
                resourcesOpen
                  ? "bi bi-chevron-up"
                  : "bi bi-chevron-down"
              }
            ></i>

          </button>

          {resourcesOpen && (

            <div className="iap-sidebar-submenu">

              <NavLink
                to="/how-to-apply"
                onClick={closeMenu}
              >
                <i className="bi bi-file-earmark-text"></i>
                How to Apply
              </NavLink>

              <NavLink
                to="/faqs"
                onClick={closeMenu}
              >
                <i className="bi bi-question-circle"></i>
                FAQs
              </NavLink>

              <NavLink
                to="/gallery"
                onClick={closeMenu}
              >
                <i className="bi bi-images"></i>
                Gallery
              </NavLink>

            </div>

          )}

        </div>

      </aside>

    </>
  );
}

export default Header;