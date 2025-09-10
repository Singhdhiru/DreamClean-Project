import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BookNowModal from './BookNowModal'

// Navigation Menu Component
function NavMenu() {
   const location = useLocation()
   const isHomePage = location.pathname === '/'

   const handleNavClick = (sectionId, e) => {
      if (isHomePage) {
         e.preventDefault()
         // Update URL with hash
         window.history.pushState(null, '', `#${sectionId}`)
         const element = document.getElementById(sectionId)
         if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
         }
      }
   }

   const NavItem = ({ to, sectionId, children, isActive = false, cta = false }) => {
      const baseClasses =
         'relative group transition-colors duration-200'
      const colorClasses = 'hover:text-blue-600 dark:hover:text-blue-400'
      const ctaClasses = cta
         ? 'px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:scale-105'
         : ''
      const combinedClasses = `${baseClasses} ${colorClasses} ${ctaClasses} ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`

      if (isHomePage && sectionId) {
         return (
            <a
               href={`#${sectionId}`}
               className={combinedClasses}
               onClick={(e) => handleNavClick(sectionId, e)}
            >
               {children}
               {!cta && (
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
               )}
            </a>
         )
      }

      return (
         <Link to={to} className={combinedClasses}>
            {children}
            {!cta && (
               <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            )}
         </Link>
      )
   }

   return (
      <div className="hidden md:flex gap-8 font-medium text-gray-700 dark:text-gray-300">
         <NavItem to="/" sectionId="home" isActive={location.pathname === '/'}>
            Home
         </NavItem>
         <NavItem
            to="/#services"
            sectionId="services"
            isActive={
               location.pathname === '/' && location.hash === '#services'
            }
         >
            Services
         </NavItem>
         <NavItem
            to="/about"
            sectionId="about"
            isActive={location.pathname === '/about'}
         >
            About Us
         </NavItem>
         <NavItem
            to="/contact"
            sectionId="contact"
            isActive={location.pathname === '/contact'}
         >
            Contact Us
         </NavItem>
         <NavItem
            to="/faq"
            sectionId="faq"
            isActive={location.pathname === '/faq'}
         >
            FAQ's
         </NavItem>
         <NavItem
            to="/register-maid"
            isActive={location.pathname === '/register-maid'}
            cta
         >
            Register as Maid
         </NavItem>
      </div>
   )
}

export default function Navbar() {
   const [isDarkMode, setIsDarkMode] = useState(false)
   const location = useLocation()
   const [isBookOpen, setIsBookOpen] = useState(false)

   useEffect(() => {
      // Check for saved theme preference or default to light mode
      const savedTheme = localStorage.getItem('theme')
      if (
         savedTheme === 'dark' ||
         (!savedTheme &&
            window.matchMedia('(prefers-color-scheme: dark)').matches)
      ) {
         setIsDarkMode(true)
         document.documentElement.classList.add('dark')
      }
   }, [])

   const toggleDarkMode = () => {
      setIsDarkMode(!isDarkMode)
      if (isDarkMode) {
         document.documentElement.classList.remove('dark')
         localStorage.setItem('theme', 'light')
      } else {
         document.documentElement.classList.add('dark')
         localStorage.setItem('theme', 'dark')
      }
   }

   return (
      <>
      <nav className="flex items-center justify-between px-4 md:px-10 py-5 shadow-lg bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50">
         {/* Logo and Book Now Button */}
         <div className="flex items-center gap-2 md:gap-6">
            <Link
               to="/"
               className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 cursor-pointer"
            >
               Dream Cleaners
            </Link>

            {/* Book Now Button - Hidden on mobile */}
            <Link
               to="#"
               className="hidden md:block px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 transform"
               onClick={(e) => {
                  e.preventDefault()
                  setIsBookOpen(true)
               }}
            >
               Book Now
            </Link>
         </div>

         {/* Right side - Menu and Dark Mode Toggle */}
         <div className="flex items-center gap-4">
            {/* Menu - Hidden on mobile */}
            <NavMenu />

            {/* Mobile Book Now Button */}
            <Link
               to="#"
               className="md:hidden px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-200 transform"
               onClick={(e) => {
                  e.preventDefault()
                  setIsBookOpen(true)
               }}
            >
               Book Now
            </Link>

            {/* Dark Mode Toggle Button */}
            <button
               onClick={toggleDarkMode}
               className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
               aria-label="Toggle dark mode"
            >
               {isDarkMode ? (
                  // Sun icon for light mode
                  <svg
                     className="w-5 h-5 text-yellow-500"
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
                  // Moon icon for dark mode
                  <svg
                     className="w-5 h-5 text-gray-600"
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
         </div>
      </nav>
      <BookNowModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
      </>
   )
}
