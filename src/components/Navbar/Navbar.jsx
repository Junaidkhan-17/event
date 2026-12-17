
import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowRight,
  CalendarDays,
  Menu,
  X,
} from "lucide-react";

import { NavLink, useLocation } from "react-router-dom";

import eventlogo from "../../assets/eventlogo.png";

import "./Navbar.css";
import "./NavbarResponsive.css";

// =========================================
// NAVIGATION LINKS
// =========================================

const navigationLinks = [
  {
    label: "Home",
    path: "/",
    end: true,
  },
  {
    label: "Gallery",
    path: "/gallery",
  },
  {
    label: "Our Services",
    path: "/services",
  },
  {
    label: "Our Work",
    path: "/gallery",
  },
  {
    label: "Testimonials",
    path: "/testimonials",
  },
  {
    label: "Contact Us",
    path: "/contact",
  },
];

// =========================================
// NAVBAR ANIMATIONS
// =========================================

const navbarVariants = {
  hidden: {
    opacity: 0,
    y: -100,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const reducedNavbarVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      duration: 0.15,
    },
  },
};

const reducedItemVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      duration: 0.15,
    },
  },
};

// =========================================
// NAVBAR COMPONENT
// =========================================

const Navbar = ({
  logo = eventlogo,
  logoAlt = "Aesthetic Event Nagpur",
}) => {
  const [isScrolled, setIsScrolled] = useState(
    () => window.scrollY > 120
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const location = useLocation();

  const parentVariants = prefersReducedMotion
    ? reducedNavbarVariants
    : navbarVariants;

  const childVariants = prefersReducedMotion
    ? reducedItemVariants
    : itemVariants;

  // =========================================
  // FLOATING NAVBAR SCROLL DETECTION
  // =========================================

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // =========================================
  // CLOSE MENU WHEN ROUTE CHANGES
  // =========================================

  useEffect(() => {
    setMenuOpen(false);

    // Start the newly selected page from the top.
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setIsScrolled(false);
  }, [location.pathname]);
  // =========================================
  // MOBILE BODY SCROLL LOCK
  // =========================================

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // =========================================
  // CLOSE MOBILE MENU
  // =========================================

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  // =========================================
  // MOBILE MENU TOGGLE
  // =========================================

  const handleMenuToggle = () => {
    setMenuOpen((previous) => !previous);
  };

  // =========================================
  // ESCAPE KEY
  // =========================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // =========================================
  // NAV LINK CLASS
  // =========================================

  const getDesktopLinkClass = ({ isActive }) =>
    `aesthetic-nav-link ${
      isActive ? "aesthetic-nav-active" : ""
    }`;

  const getMobileLinkClass = ({ isActive }) =>
    isActive ? "mobile-nav-active" : "";

  // =========================================
  // JSX
  // =========================================

  return (
    <>
      {/* =====================================
          FLOATING DESKTOP / MOBILE NAVBAR
      ====================================== */}

      <AnimatePresence initial={false}>
        {isScrolled && (
          <motion.header
            className="aesthetic-navbar aesthetic-navbar-scrolled"
            variants={parentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="aesthetic-navbar-inner">

              {/* LOGO */}

              <motion.div variants={childVariants}>
                <NavLink
                  to="/"
                  end
                  className="aesthetic-navbar-logo"
                  onClick={closeMobileMenu}
                  aria-label="Aesthetic Event Home"
                >
                  <img
                    src={logo}
                    alt={logoAlt}
                    className="aesthetic-navbar-logo-image"
                  />
                </NavLink>
              </motion.div>

              {/* DESKTOP NAVIGATION */}

              <nav
                className="aesthetic-navbar-navigation"
                aria-label="Main navigation"
              >
                {navigationLinks.map((link) => (
                  <motion.div
                    className="aesthetic-nav-item"
                    key={link.path}
                    variants={childVariants}
                  >
                    <NavLink
                      to={link.path}
                      end={link.end}
                      className={getDesktopLinkClass}
                      aria-label={link.label}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* BOOKING CTA */}

              <motion.div variants={childVariants}>
                <NavLink
                  to="/contact"
                  className="aesthetic-navbar-cta"
                  onClick={closeMobileMenu}
                >
                  <CalendarDays
                    size={20}
                    strokeWidth={1.8}
                    className="navbar-cta-calendar"
                  />

                  <span>Plan Your Event</span>

                  <ArrowRight
                    size={20}
                    strokeWidth={1.8}
                    className="navbar-cta-arrow"
                  />
                </NavLink>
              </motion.div>

              {/* MOBILE MENU BUTTON */}

              <button
                type="button"
                className="aesthetic-navbar-toggle"
                onClick={handleMenuToggle}
                aria-label={
                  menuOpen ? "Close menu" : "Open menu"
                }
                aria-expanded={menuOpen}
                aria-controls="aesthetic-mobile-menu"
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.span
                    key={menuOpen ? "close" : "menu"}
                    initial={{
                      opacity: 0,
                      rotate: -45,
                      scale: 0.7,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: 45,
                      scale: 0.7,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >
                    {menuOpen ? (
                      <X size={24} />
                    ) : (
                      <Menu size={24} />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* =====================================
          MOBILE BACKDROP
      ====================================== */}

      <AnimatePresence>
        {menuOpen && isScrolled && (
          <motion.button
            type="button"
            className="aesthetic-mobile-backdrop"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* =====================================
          MOBILE NAVIGATION PANEL
      ====================================== */}

      <AnimatePresence>
        {menuOpen && isScrolled && (
          <motion.div
            id="aesthetic-mobile-menu"
            className="aesthetic-mobile-panel"
            initial={{
              opacity: 0,
              y: -20,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -15,
              scale: 0.97,
            }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* MOBILE HEADING */}

            <div className="aesthetic-mobile-heading">
              <span>Explore Aesthetic Event</span>
              <span />
            </div>

            {/* MOBILE LINKS */}

            <nav
              className="aesthetic-mobile-navigation"
              aria-label="Mobile navigation"
            >
              {navigationLinks.map((link, index) => (
                <div
                  className="aesthetic-mobile-item"
                  key={link.path}
                >
                  <div className="aesthetic-mobile-link-row">
                    <NavLink
                      to={link.path}
                      end={link.end}
                      className={getMobileLinkClass}
                      onClick={closeMobileMenu}
                    >
                      <span className="mobile-nav-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {link.label}
                    </NavLink>
                  </div>
                </div>
              ))}
            </nav>

            {/* MOBILE BOOKING BUTTON */}

            <NavLink
              to="/contact"
              className="aesthetic-mobile-cta"
              onClick={closeMobileMenu}
            >
              <CalendarDays size={19} />

              <span>Plan Your Event</span>

              <ArrowRight size={19} />
            </NavLink>

            {/* MOBILE TAGLINE */}

            <p className="aesthetic-mobile-tagline">
              Creating Moments. Crafting Memories.
            </p>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
