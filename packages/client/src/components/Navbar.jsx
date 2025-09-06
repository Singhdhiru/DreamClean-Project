import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <nav className="flex items-center justify-between px-4 md:px-10 py-5 shadow-lg bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50">
      {/* Logo and Book Now Button */}
      <div className="flex items-center gap-2 md:gap-6">
        <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">
          Dream Cleaners
        </div>
        
        {/* Book Now Button - Hidden on mobile */}
        <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 transform">
          Book Now
        </button>
      </div>



      {/* Right side - Menu and Dark Mode Toggle */}
      <div className="flex items-center gap-4">
        {/* Menu - Hidden on mobile */}
        <div className="hidden md:flex gap-8 font-medium text-gray-700 dark:text-gray-300">
          <a href="#home" className="relative group hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200" onClick={(e) => {
            e.preventDefault();
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
          }}>
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#services" className="relative group hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200" onClick={(e) => {
            e.preventDefault();
            document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
          }}>
            Services
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#about" className="relative group hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200" onClick={(e) => {
            e.preventDefault();
            document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
          }}>
            About Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="relative group hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200" onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
          }}>
            Contact Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#faq" className="relative group hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200" onClick={(e) => {
            e.preventDefault();
            document.getElementById('faq').scrollIntoView({ behavior: 'smooth' });
          }}>
            FAQ's
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* Mobile Book Now Button */}
        <button className="md:hidden px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-200 transform">
          Book Now
        </button>

        {/* Dark Mode Toggle Button */}
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            // Sun icon for light mode
            <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            // Moon icon for dark mode
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}
