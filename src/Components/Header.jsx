
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import "../Style/Meetraj/Header.css";
import supabase from "../config/supabase";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  // Menu States

  const [menuOpen, setMenuOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // Authentication States

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);

  // References

  const headerRef = useRef(null);
  const loginRef = useRef(null);
  const resourcesRef = useRef(null);

  const [headerHeight, setHeaderHeight] = useState(80);

  const userId = user?.id;

  // Close All Menus

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setModulesOpen(false);
    setResourcesOpen(false);
    setLoginOpen(false);
  }, []);

  // Detect Login and Logout

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
        setAuthLoading(false);

        if (event === "SIGNED_OUT") {
          setProfile(null);
          closeMenu();
        }
      }
    );

    return () => {
      data.subscription.unsubscribe();
    };
  }, [closeMenu]);

  // Fetch User Profile From Supabase

  useEffect(() => {
    let cancelled = false;

    setProfile(null);
    setAvatarFailed(false);

    if (!userId) {
      setProfileLoading(false);
      return;
    }

    async function fetchProfile() {
      setProfileLoading(true);

      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("id, name, email, role, status")
          .eq("id", userId)
          .single();

        if (error) {
          throw error;
        }

        if (!cancelled) {
          setProfile(data);
        }
      } catch (error) {
        console.error(
          "Profile Fetch Error:",
          error.message
        );

        if (!cancelled) {
          setProfile(null);
        }
      } finally {
        if (!cancelled) {
          setProfileLoading(false);
        }
      }
    }

    fetchProfile();

    return () => {
      cancelled = true;
    };
  }, [userId, location.key]);

  // Calculate Header Height Automatically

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

  // Close Menus on Route Change

  useEffect(() => {
    closeMenu();
  }, [location.pathname, closeMenu]);

  // Close Menu Using Escape Key

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === "Escape") {
        closeMenu();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [closeMenu]);

  // Close Profile Dropdown on Outside Click

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        loginRef.current &&
        !loginRef.current.contains(e.target)
      ) {
        setLoginOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target)) {
        setResourcesOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  // Logout Function

  async function handleLogout() {
    if (logoutLoading) return;

    setLogoutLoading(true);
    setLogoutError("");

    try {
      const { error } = await supabase.auth.signOut({
        scope: "local",
      });

      if (error) {
        throw error;
      }

      setUser(null);
      setProfile(null);

      closeMenu();

      navigate("/", {
        replace: true,
      });
    } catch (error) {
      console.error("Logout Error:", error.message);

      setLogoutError(
        "Unable to logout. Please try again."
      );
    } finally {
      setLogoutLoading(false);
    }
  }

  // Current User Information

  const currentProfile =
    profile?.id === userId ? profile : null;

  const displayName =
    currentProfile?.name ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "User";

  const avatarUrl =
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture;

  const avatarLetter =
    user?.email?.charAt(0).toUpperCase() || "U";

  const userRole = currentProfile?.role;
  const userStatus = currentProfile?.status;

  const isAdmin =
    userRole === "admin" &&
    userStatus === "active";

  const isIntern =
    userRole === "intern" &&
    userStatus === "active";

  // Toggle Login Dropdown

  function toggleLogin() {
    setLoginOpen((previous) => !previous);
    setResourcesOpen(false);
    setMenuOpen(false);
    setLogoutError("");
  }

  return (
    <>

      {/* Main Header */}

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
                setMenuOpen((previous) => !previous);
                setLoginOpen(false);
                setResourcesOpen(false);
              }}
            >
              <i className="bi bi-list"></i>
            </button>

            {/* Website Logo */}

            <Link
              to="/"
              className="iap-nav-logo"
              aria-label="IAPES Home"
              onClick={closeMenu}
            >
              <img
                src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`}
                alt=""
              />
              <span className="iap-brand-name">
                IAPES<small>Internship System</small>
              </span>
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

            {/* Resources dropdown in top navbar */}
            <div className="iap-resources-container" ref={resourcesRef}>
              <button
                type="button"
                className={`iap-nav-link iap-resources-button ${resourcesOpen || ["/how-to-apply", "/faqs", "/gallery"].includes(location.pathname) ? "active" : ""}`}
                aria-expanded={resourcesOpen}
                aria-controls="iap-resources-dropdown"
                onClick={() => {
                  setResourcesOpen((previous) => !previous);
                  setLoginOpen(false);
                  setMenuOpen(false);
                }}
              >
                Resources
                <i className={resourcesOpen ? "bi bi-chevron-up" : "bi bi-chevron-down"} aria-hidden="true"></i>
              </button>
              {resourcesOpen && (
                <div id="iap-resources-dropdown" className="iap-login-dropdown iap-resources-dropdown">
                  <NavLink to="/how-to-apply" onClick={closeMenu}>
                    <i className="bi bi-file-earmark-text"></i> How to Apply
                  </NavLink>
                  <NavLink to="/faqs" onClick={closeMenu}>
                    <i className="bi bi-question-circle"></i> FAQs
                  </NavLink>
                  <NavLink to="/gallery" onClick={closeMenu}>
                    <i className="bi bi-images"></i> Gallery
                  </NavLink>
                </div>
              )}
            </div>

            {/* Login and Profile Section */}

            <div
              className="iap-login-container"
              ref={loginRef}
            >

              {authLoading ? (

                /* Authentication Loading */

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

                  {/* Profile Icon */}

                  <button
                    type="button"
                    className="iap-profile-icon"
                    aria-label="My Account"
                    aria-expanded={loginOpen}
                    onClick={toggleLogin}
                  >

                    {avatarUrl && !avatarFailed ? (

                      <img
                        className="iap-google-avatar"
                        src={avatarUrl}
                        alt="Profile"
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarFailed(true)}
                      />

                    ) : (

                      <span className="iap-email-avatar">
                        {avatarLetter}
                      </span>

                    )}

                  </button>

                  {/* Profile Dropdown */}

                  {loginOpen && (

                    <div className="iap-login-dropdown iap-profile-dropdown">

                      {/* User Details */}

                      <div className="iap-profile-details">

                        <div className="iap-dropdown-avatar">

                          {avatarUrl && !avatarFailed ? (

                            <img
                              src={avatarUrl}
                              alt="Profile"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setAvatarFailed(true)
                              }
                            />

                          ) : (

                            <span>{avatarLetter}</span>

                          )}

                        </div>

                        <h4>{displayName}</h4>

                        <p>{user.email}</p>

                        {/* Role */}

                        <span className="iap-role-badge">

                          <i
                            className={
                              isAdmin
                                ? "bi bi-shield-check"
                                : "bi bi-person-circle"
                            }
                          ></i>

                          {profileLoading
                            ? "Loading profile..."
                            : userRole === "admin"
                            ? "Administrator"
                            : userRole === "intern"
                            ? "Intern"
                            : "User"}

                        </span>

                        {/* Account Status */}

                        {currentProfile && (

                          <span
                            className={`iap-account-status ${
                              userStatus === "active"
                                ? "status-active"
                                : userStatus === "pending"
                                ? "status-pending"
                                : "status-inactive"
                            }`}
                          >

                            <i
                              className={
                                userStatus === "active"
                                  ? "bi bi-check-circle-fill"
                                  : "bi bi-info-circle"
                              }
                            ></i>

                            {userStatus === "active"
                              ? "Active Account"
                              : userStatus === "pending"
                              ? "Pending Approval"
                              : "Inactive Account"}

                          </span>

                        )}

                        {!profileLoading && !currentProfile && (
                          <p className="iap-profile-unavailable">
                            Profile unavailable. Contact support.
                          </p>
                        )}

                      </div>

                      {/* Administrator Dashboard */}

                      {isAdmin && (

                        <Link
                          to="/admin"
                          className="iap-profile-link"
                          onClick={closeMenu}
                        >
                          <i className="bi bi-speedometer2"></i>

                          Admin Dashboard
                        </Link>

                      )}

                      {/* Intern Dashboard */}

                      {isIntern && (

                        <>

                          <Link
                            to="/intern-module/dashboard"
                            className="iap-profile-link"
                            onClick={closeMenu}
                          >
                            <i className="bi bi-grid"></i>

                            Intern Dashboard
                          </Link>

                          <Link
                            to="/intern-module/profile"
                            className="iap-profile-link"
                            onClick={closeMenu}
                          >
                            <i className="bi bi-person"></i>

                            My Profile
                          </Link>

                        </>

                      )}

                      {/* Contact Support */}

                      <Link
                        to="/contact"
                        className="iap-profile-link"
                        onClick={closeMenu}
                      >
                        <i className="bi bi-headset"></i>

                        Contact Support
                      </Link>

                      {/* Logout Error */}

                      {logoutError && (

                        <p
                          className="iap-logout-error"
                          role="alert"
                        >
                          {logoutError}
                        </p>

                      )}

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
                    onClick={toggleLogin}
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
        aria-label="Modules"
        aria-hidden={!menuOpen}
      >

        {/* Sidebar Heading */}

        <div className="iap-sidebar-heading">

          <div className="iap-sidebar-brand">

            <img
              src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`}
              alt="IAPES"
            />

            <h3>IAPES</h3>

          </div>

          <button
            type="button"
            className="iap-sidebar-close"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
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
            tabIndex={menuOpen ? 0 : -1}
            onClick={() =>
              setModulesOpen((previous) => !previous)
            }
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

          {modulesOpen && menuOpen && (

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


        </div>

      </aside>

    </>
  );
}

export default Header;
