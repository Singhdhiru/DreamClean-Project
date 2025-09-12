// Test change to check Git status

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BookNowModal from "./BookNowModal";

// -------------------- NavMenu --------------------
function NavMenu({ isMobile = false, onLinkClick }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const handleNavClick = (sectionId, e) => {
    if (isHomePage) {
      e.preventDefault();
      window.history.pushState(null, "", `#${sectionId}`);
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
      if (onLinkClick) onLinkClick();
    }
  };

  const NavItem = ({ to, sectionId, children, isActive = false, cta = false }) => {
    const baseClasses = "relative group transition-all duration-200 cursor-pointer";
    const colorClasses = "hover:text-blue-600 dark:hover:text-blue-400";
    const ctaClasses = cta
      ? "px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-xl hover:scale-105"
      : "";
    const combinedClasses = `${baseClasses} ${colorClasses} ${ctaClasses} ${
      isActive ? "text-blue-600 dark:text-blue-400" : ""
    }`;

    if (isHomePage && sectionId) {
      return (
        <a
          href={`#${sectionId}`}
          className={combinedClasses}
          onClick={(e) => handleNavClick(sectionId, e)}
        >
          {children}
          {!cta && (
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
          )}
        </a>
      );
    }

    return (
      <Link to={to} className={combinedClasses} onClick={onLinkClick}>
        {children}
        {!cta && (
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
        )}
      </Link>
    );
  };

  return (
    <div
      className={`${
        isMobile ? "flex flex-col gap-6 text-lg" : "hidden md:flex gap-8"
      } font-medium text-gray-700 dark:text-gray-300`}
    >
      <NavItem to="/" sectionId="home" isActive={location.pathname === "/"}>
        Home
      </NavItem>
      <NavItem
        to="/#services"
        sectionId="services"
        isActive={location.pathname === "/" && location.hash === "#services"}
      >
        Services
      </NavItem>
      <NavItem to="/about" sectionId="about" isActive={location.pathname === "/about"}>
        About Us
      </NavItem>
      <NavItem to="/contact" sectionId="contact" isActive={location.pathname === "/contact"}>
        Contact Us
      </NavItem>
      <NavItem to="/faq" sectionId="faq" isActive={location.pathname === "/faq"}>
        FAQ's
      </NavItem>
      <NavItem to="/register-maid" isActive={location.pathname === "/register-maid"} cta>
        Register as Maid
      </NavItem>
    </div>
  );
}

// -------------------- Navbar Component --------------------
export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    const checkScreenSize = () => {
      setIsMobileScreen(window.innerWidth < 600); // changed to 600px breakpoint here
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <>
      <nav className="flex items-center justify-between px-4 md:px-10 py-5 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 cursor-pointer"
        >
          Dream Cleaners
        </Link>

        {/* Desktop Menu + Book Now + Dark Mode Toggle */}
        <div className="hidden md:flex items-center gap-6">
          <NavMenu />
          <Link
            to="#"
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200"
            onClick={(e) => {
              e.preventDefault();
              setIsBookOpen(true);
            }}
          >
            Book Now
          </Link>

          {/* Dark Mode Toggle for Desktop (show only on >= 600px) */}
          {!isMobileScreen && (
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 self-center"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <svg
                  className="w-6 h-6 text-yellow-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Right Side - Mobile */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Conditionally hidden Book Now on Mobile */}
          {!isMobileScreen && (
            <Link
              to="#"
              className="md:hidden px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
              onClick={(e) => {
                e.preventDefault();
                setIsBookOpen(true);
              }}
            >
              Book Now
            </Link>
          )}

          {/* Hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="fixed top-0 left-0 h-full w-72 bg-white/80 dark:bg-gray-900/80 
                         backdrop-blur-2xl shadow-2xl z-50 p-6 flex flex-col 
                         border-r border-transparent"
              style={{ borderImage: "linear-gradient(to bottom, #3b82f6, #9333ea) 1" }}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 p-2 rounded-full 
                           bg-gray-200/80 dark:bg-gray-700/80 
                           hover:scale-110 hover:shadow-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </button>

              {/* Drawer Links */}
              <motion.div
                className="flex flex-col gap-6 mt-12"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.12 } },
                }}
              >
                {[ 
                  { to: "/", label: "Home" },
                  { to: "/#services", label: "Services" },
                  { to: "/about", label: "About Us" },
                  { to: "/contact", label: "Contact Us" },
                  { to: "/faq", label: "FAQ's" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { x: -30, opacity: 0 },
                      visible: { x: 0, opacity: 1 },
                    }}
                    transition={{ type: "tween", duration: 0.4 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setIsMenuOpen(false)}
                      className={`text-lg font-medium transition-colors ${
                        item.cta
                          ? "px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-xl"
                          : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>

              {/* Dark Mode Toggle inside drawer for mobile only */}
              {isMobileScreen && (
                <button
                  onClick={toggleDarkMode}
                  className="mt-8 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 self-start"
                  aria-label="Toggle dark mode"
                >
                  {isDarkMode ? (
                    <svg
                      className="w-6 h-6 text-yellow-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-6 h-6 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </svg>
                  )}
                </button>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <BookNowModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
    </>
  );
}
