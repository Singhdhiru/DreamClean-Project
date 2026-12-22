import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import logo from "../assets/logo.jpeg";
import { ADMIN_URL } from "../config/admin";
import BookNowModal from "./BookNowModal";

// Nav Item Component - declared outside to avoid recreation on each render
function NavItem({
  to,
  sectionId,
  children,
  isActive = false,
  cta = false,
  onClick,
  isHomePage,
  onNavClick,
}) {
  const baseClasses =
    "relative group transition-all duration-300 ease-out font-medium";
  const colorClasses = isActive
    ? "text-blue-600 dark:text-blue-400"
    : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400";
  const ctaClasses = cta
    ? "px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/25 hover:scale-105 transform transition-all duration-300 border border-transparent hover:border-white/20"
    : "";
  const combinedClasses = `${baseClasses} ${colorClasses} ${ctaClasses}`;

  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
      return;
    }
    if (isHomePage && sectionId && onNavClick) {
      onNavClick(sectionId, e);
    }
  };

  if (onClick || (isHomePage && sectionId)) {
    return (
      <a
        href={onClick ? "#" : `#${sectionId}`}
        className={combinedClasses}
        onClick={handleClick}
      >
        {children}
        {!cta && (
          <>
            <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            <span className="absolute inset-0 -z-10 rounded-lg bg-blue-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-blue-900/20"></span>
          </>
        )}
      </a>
    );
  }

  return (
    <Link to={to} className={combinedClasses}>
      {children}
      {!cta && (
        <>
          <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
          <span className="absolute inset-0 -z-10 rounded-lg bg-blue-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-blue-900/20"></span>
        </>
      )}
    </Link>
  );
}

// Navigation Menu Component
function NavMenu() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const handleNavClick = (sectionId, e) => {
    if (isHomePage) {
      e.preventDefault();
      // Update URL with hash
      window.history.pushState(null, "", `#${sectionId}`);
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="hidden gap-2 font-medium lg:flex xl:gap-4">
      <NavItem
        to="/"
        sectionId="home"
        isActive={location.pathname === "/"}
        isHomePage={isHomePage}
        onNavClick={handleNavClick}
      >
        <span className="px-3 py-2">Home</span>
      </NavItem>
      <NavItem
        to="/#services"
        sectionId="services"
        isActive={location.pathname === "/" && location.hash === "#services"}
        isHomePage={isHomePage}
        onNavClick={handleNavClick}
      >
        <span className="px-3 py-2">Services</span>
      </NavItem>
      <NavItem
        to="/about"
        sectionId="about"
        isActive={location.pathname === "/about"}
        isHomePage={isHomePage}
        onNavClick={handleNavClick}
      >
        <span className="px-3 py-2">About Us</span>
      </NavItem>
      <NavItem to="/gallery" isActive={location.pathname === "/gallery"}>
        <span className="px-3 py-2">Gallery</span>
      </NavItem>
      <NavItem
        to="/contact"
        sectionId="contact"
        isActive={location.pathname === "/contact"}
        isHomePage={isHomePage}
        onNavClick={handleNavClick}
      >
        <span className="px-3 py-2">Contact</span>
      </NavItem>
      <NavItem
        to="/faq"
        sectionId="faq"
        isActive={location.pathname === "/faq"}
        isHomePage={isHomePage}
        onNavClick={handleNavClick}
      >
        <span className="px-3 py-2">FAQ's</span>
      </NavItem>
      <a
        href={ADMIN_URL}
        className="group relative transform rounded-full border border-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 px-6 py-2.5 font-medium font-semibold text-white shadow-lg transition-all duration-300 ease-out hover:scale-105 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/25"
      >
        Dashboard
      </a>
    </div>
  );
}

// Mobile Navigation Item Component
function MobileNavItem({ to, sectionId, children, onClick, icon }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isActive =
    location.pathname === to ||
    (isHomePage && sectionId && location.hash === `#${sectionId}`);

  const handleClick = (e) => {
    // If we're on home page and item has sectionId, scroll to section
    if (isHomePage && sectionId) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    // Always call onClick to close menu
    if (onClick) {
      onClick();
    }
  };

  const baseClasses = `block w-full px-5 py-4 rounded-2xl font-medium transition-all duration-300 transform hover:scale-[1.02] ${
    isActive
      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-600 dark:text-blue-400 shadow-lg border border-blue-200/50 dark:border-blue-700/50"
      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-md"
  }`;

  // For home page sections, use anchor tags
  if (isHomePage && sectionId) {
    return (
      <a href={`#${sectionId}`} className={baseClasses} onClick={handleClick}>
        <span className="flex items-center gap-4">
          <span className="flex-shrink-0 text-xl">{icon}</span>
          <span className="font-semibold">{children}</span>
          {isActive && (
            <span className="ml-auto">
              <svg
                className="h-5 w-5 text-blue-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          )}
        </span>
      </a>
    );
  }

  // For other pages, use React Router Link
  return (
    <Link to={to} className={baseClasses} onClick={onClick}>
      <span className="flex items-center gap-4">
        <span className="flex-shrink-0 text-xl">{icon}</span>
        <span className="font-semibold">{children}</span>
        {isActive && (
          <span className="ml-auto">
            <svg
              className="h-5 w-5 text-blue-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        )}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Initialize state from localStorage or system preference
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return savedTheme === "dark" || (!savedTheme && prefersDark);
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);

  useEffect(() => {
    // Apply dark mode class on mount and state changes
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Handle scroll effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Spacer div to prevent content from hiding behind fixed navbar */}
      <div className="h-12 md:h-14"></div>

      <nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-white/80 shadow-xl backdrop-blur-xl dark:bg-gray-900/80"
            : "bg-white/95 shadow-lg backdrop-blur-sm dark:bg-gray-900/95"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Logo */}
            <div className="flex flex-shrink-0 items-center">
              <Link
                to="/"
                className="group flex cursor-pointer items-center gap-3 transition-all duration-300 hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={logo}
                    alt="Dream Cleaners Logo"
                    className="h-10 w-10 rounded-xl object-contain shadow-lg transition-all duration-300 group-hover:shadow-xl sm:h-12 sm:w-12 md:h-14 md:w-14"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-400/20 to-purple-400/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold text-blue-600 sm:text-2xl md:text-3xl dark:text-blue-400">
                    Dream Cleaners
                  </h1>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Professional Cleaning
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden items-center gap-8 lg:flex">
              <NavMenu />
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="rounded-full bg-gray-100/80 p-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-gray-200 hover:shadow-md dark:bg-gray-800/80 dark:hover:bg-gray-700"
                aria-label="Toggle dark mode"
              >
                <div className="relative">
                  {isDarkMode ? (
                    <svg
                      className="h-5 w-5 text-yellow-500 transition-transform duration-300 hover:rotate-12"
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
                      className="h-5 w-5 text-gray-600 transition-transform duration-300 hover:rotate-12"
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
                </div>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className="rounded-full bg-gray-100/80 p-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-gray-200 hover:shadow-md lg:hidden dark:bg-gray-800/80 dark:hover:bg-gray-700"
                aria-label="Toggle mobile menu"
              >
                <svg
                  className={`h-6 w-6 text-gray-600 transition-transform duration-300 dark:text-gray-300 ${
                    isMobileMenuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm transform border-l border-gray-200 bg-white shadow-2xl transition-transform duration-500 ease-out lg:hidden dark:border-gray-700 dark:bg-gray-900 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Mobile Menu Header */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent"></div>
          <div className="relative flex items-center justify-between border-b border-gray-200/50 p-6 dark:border-gray-700/50">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Dream Cleaners Logo"
                className="h-10 w-10 rounded-xl object-contain shadow-lg"
              />
              <div>
                <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  Menu
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Navigation
                </p>
              </div>
            </div>
            <button
              onClick={closeMobileMenu}
              className="rounded-full bg-gray-100 p-2 shadow-sm transition-all duration-300 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
              aria-label="Close menu"
            >
              <svg
                className="h-6 w-6 text-gray-600 dark:text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Items */}
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex-1 space-y-4 px-6 py-8">
            <MobileNavItem
              to="/"
              sectionId="home"
              onClick={closeMobileMenu}
              icon="🏠"
            >
              Home
            </MobileNavItem>

            <MobileNavItem
              to="/#services"
              sectionId="services"
              onClick={closeMobileMenu}
              icon="🛠️"
            >
              Services
            </MobileNavItem>

            <MobileNavItem
              to="/about"
              sectionId="about"
              onClick={closeMobileMenu}
              icon="ℹ️"
            >
              About Us
            </MobileNavItem>

            <MobileNavItem to="/gallery" onClick={closeMobileMenu} icon="🖼️">
              Gallery
            </MobileNavItem>

            <MobileNavItem
              to="/contact"
              sectionId="contact"
              onClick={closeMobileMenu}
              icon="📞"
            >
              Contact
            </MobileNavItem>

            <MobileNavItem
              to="/faq"
              sectionId="faq"
              onClick={closeMobileMenu}
              icon="❓"
            >
              FAQ's
            </MobileNavItem>

            {/* Divider */}
            <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-600"></div>

            {/* Admin Dashboard Button */}
            <a
              href={ADMIN_URL}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-4 text-center font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              onClick={closeMobileMenu}
            >
              <span className="text-xl">🔐</span>
              <span>Admin Dashboard</span>
            </a>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={() => {
                  setIsBookOpen(true);
                  closeMobileMenu();
                }}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 px-6 py-4 text-center font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <span className="text-xl">📅</span>
                <span>Book Cleaning Service</span>
              </button>

              <Link
                to="/register-maid"
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-700 px-6 py-4 text-center font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                onClick={closeMobileMenu}
              >
                <span className="text-xl">👥</span>
                <span>Join Our Team</span>
              </Link>
            </div>
          </div>

          {/* Footer Info */}
          <div className="border-t border-gray-200/50 bg-gradient-to-t from-gray-50 to-transparent px-6 py-6 dark:border-gray-700/50 dark:from-gray-800/50">
            <div className="space-y-2 text-center">
              <p className="font-semibold text-gray-800 dark:text-gray-200">
                Professional Cleaning Services
              </p>
              <p className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span>📍</span>
                <span>Mumbai & Nearby Areas</span>
              </p>
              <div className="flex items-center justify-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span>⭐ 4.9 Rating</span>
                <span>•</span>
                <span>🏆 Trusted Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookNowModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
    </>
  );
}
