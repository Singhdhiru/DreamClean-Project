// import { useState, useEffect } from 'react'
// import { Link, useLocation } from 'react-router-dom'
// import BookNowModal from './BookNowModal'
// import logo from '../assets/logo.jpeg'

// // Navigation Menu Component
// function NavMenu({ setIsBookOpen }) {
//    const location = useLocation()
//    const isHomePage = location.pathname === '/'

//    const handleNavClick = (sectionId, e) => {
//       if (isHomePage) {
//          e.preventDefault()
//          // Update URL with hash
//          window.history.pushState(null, '', `#${sectionId}`)
//          const element = document.getElementById(sectionId)
//          if (element) {
//             element.scrollIntoView({ behavior: 'smooth' })
//          }
//       }
//    }

//    const NavItem = ({
//       to,
//       sectionId,
//       children,
//       isActive = false,
//       cta = false,
//       onClick,
//    }) => {
//       const baseClasses = 'relative group transition-colors duration-200'
//       const colorClasses = 'hover:text-blue-600 dark:hover:text-blue-400'
//       const ctaClasses = cta
//          ? 'px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:scale-105'
//          : ''
//       const combinedClasses = `${baseClasses} ${colorClasses} ${ctaClasses} ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`

//       const handleClick = (e) => {
//          if (onClick) {
//             onClick(e)
//             return
//          }
//          if (isHomePage && sectionId) {
//             handleNavClick(sectionId, e)
//          }
//       }

//       if (onClick || (isHomePage && sectionId)) {
//          return (
//             <a
//                href={onClick ? '#' : `#${sectionId}`}
//                className={combinedClasses}
//                onClick={handleClick}
//             >
//                {children}
//                {!cta && (
//                   <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
//                )}
//             </a>
//          )
//       }

//       return (
//          <Link to={to} className={combinedClasses}>
//             {children}
//             {!cta && (
//                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
//             )}
//          </Link>
//       )
//    }

//    return (
//       <div className="hidden md:flex gap-6 lg:gap-8 font-medium text-gray-700 dark:text-gray-300">
//          <NavItem to="/" sectionId="home" isActive={location.pathname === '/'}>
//             Home
//          </NavItem>
//          <NavItem
//             to="/#services"
//             sectionId="services"
//             isActive={
//                location.pathname === '/' && location.hash === '#services'
//             }
//          >
//             Services
//          </NavItem>
//          <NavItem
//             to="/about"
//             sectionId="about"
//             isActive={location.pathname === '/about'}
//          >
//             About Us
//          </NavItem>
//          <NavItem
//             to="/contact"
//             sectionId="contact"
//             isActive={location.pathname === '/contact'}
//          >
//             Contact Us
//          </NavItem>
//          <NavItem
//             to="/faq"
//             sectionId="faq"
//             isActive={location.pathname === '/faq'}
//          >
//             FAQ's
//          </NavItem>
//          {/* <NavItem
//             to="#"
//             cta
//             onClick={(e) => {
//                e.preventDefault()
//                setIsBookOpen(true)
//             }}
//          >
//             Book Now
//          </NavItem>
//          <NavItem
//             to="/register-maid"
//             isActive={location.pathname === '/register-maid'}
//             cta
//          >
//             Job as Maid
//          </NavItem> */}
//       </div>
//    )
// }

// // Mobile Navigation Item Component
// function MobileNavItem({ to, sectionId, children, onClick }) {
//    const location = useLocation()
//    const isHomePage = location.pathname === '/'

//    const handleClick = (e) => {
//       // If we're on home page and item has sectionId, scroll to section
//       if (isHomePage && sectionId) {
//          e.preventDefault()
//          const element = document.getElementById(sectionId)
//          if (element) {
//             element.scrollIntoView({ behavior: 'smooth' })
//          }
//       }
//       // Always call onClick to close menu
//       onClick && onClick()
//    }

//    const baseClasses = "block w-full px-4 py-3 rounded-xl font-medium transition-all duration-200 text-gray-700 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-gray-800/50 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-sm"

//    // For home page sections, use anchor tags
//    if (isHomePage && sectionId) {
//       return (
//          <a
//             href={`#${sectionId}`}
//             className={baseClasses}
//             onClick={handleClick}
//          >
//             {children}
//          </a>
//       )
//    }

//    // For other pages, use React Router Link
//    return (
//       <Link to={to} className={baseClasses} onClick={onClick}>
//          {children}
//       </Link>
//    )
// }

// export default function Navbar() {
//    const [isDarkMode, setIsDarkMode] = useState(false)
//    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
//    const location = useLocation()
//    const [isBookOpen, setIsBookOpen] = useState(false)

//    useEffect(() => {
//       // Check for saved theme preference or default to light mode
//       const savedTheme = localStorage.getItem('theme')
//       const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

//       if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
//          setIsDarkMode(true)
//          document.documentElement.classList.add('dark')
//       } else {
//          setIsDarkMode(false)
//          document.documentElement.classList.remove('dark')
//       }
//    }, [])

//    const toggleDarkMode = () => {
//       setIsDarkMode(!isDarkMode)
//       if (isDarkMode) {
//          document.documentElement.classList.remove('dark')
//          localStorage.setItem('theme', 'light')
//       } else {
//          document.documentElement.classList.add('dark')
//          localStorage.setItem('theme', 'dark')
//       }
//    }

//    const toggleMobileMenu = () => {
//       setIsMobileMenuOpen(!isMobileMenuOpen)
//    }

//    const closeMobileMenu = () => {
//       setIsMobileMenuOpen(false)
//    }

//    return (
//       <>
//          <nav className="relative flex items-center justify-between px-4 md:px-10 py-4 md:py-5 shadow-lg bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50">
//             {/* Logo */}
//             <div className="flex items-center">
//                <Link
//                   to="/"
//                   className="flex items-center gap-2 hover:scale-105 transition-transform duration-200 cursor-pointer"
//                >
//                   <img
//                      src={logo}
//                      alt="Dream Cleaners Logo"
//                      className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 object-contain rounded-lg"
//                   />
//                   <span className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                      Dream Cleaners
//                   </span>
//                </Link>
//             </div>

//             {/* Desktop Menu */}
//             <div className="hidden md:flex items-center gap-4 lg:gap-6">
//                <NavMenu setIsBookOpen={setIsBookOpen} />
//             </div>

//             {/* Mobile Right Side - Book Now, Dark Mode, Hamburger */}
//             <div className="flex items-center gap-2 sm:gap-3">
//                {/* Mobile Book Now Button - Hidden */}
//                {/* <Link
//                   to="#"
//                   className="lg:hidden px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-xs sm:text-sm hover:shadow-lg hover:scale-105 transition-all duration-200 transform"
//                   onClick={(e) => {
//                      e.preventDefault()
//                      setIsBookOpen(true)
//                   }}
//                >
//                   Book Now
//                </Link> */}

//                {/* Dark Mode Toggle Button */}
//                <button
//                   onClick={toggleDarkMode}
//                   className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
//                   aria-label="Toggle dark mode"
//                >
//                   {isDarkMode ? (
//                      // Sun icon for light mode
//                      <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                      >
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            strokeWidth={2}
//                            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
//                         />
//                      </svg>
//                   ) : (
//                      // Moon icon for dark mode
//                      <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                      >
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            strokeWidth={2}
//                            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
//                         />
//                      </svg>
//                   )}
//                </button>

//                {/* Mobile Hamburger Menu Button */}
//                <button
//                   onClick={toggleMobileMenu}
//                   className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
//                   aria-label="Toggle mobile menu"
//                >
//                   <svg
//                      className={`w-5 h-5 text-gray-600 dark:text-gray-300 transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-90' : ''}`}
//                      fill="none"
//                      stroke="currentColor"
//                      viewBox="0 0 24 24"
//                   >
//                      {isMobileMenuOpen ? (
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            strokeWidth={2}
//                            d="M6 18L18 6M6 6l12 12"
//                         />
//                      ) : (
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            strokeWidth={2}
//                            d="M4 6h16M4 12h16M4 18h16"
//                         />
//                      )}
//                   </svg>
//                </button>
//             </div>

//             {/* Mobile Menu Overlay */}
//             {isMobileMenuOpen && (
//                <div
//                   className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
//                   onClick={closeMobileMenu}
//                />
//             )}

//             {/* Mobile Menu */}
//             <div
//                className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden border-l border-blue-100 dark:border-gray-700 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
//                   }`}
//             >
//                {/* Mobile Menu Header */}
//                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20 border-b border-blue-200 dark:border-gray-600">
//                   <div className="flex items-center gap-2">
//                      <img
//                         src={logo}
//                         alt="Dream Cleaners Logo"
//                         className="h-8 w-8 object-contain rounded-lg"
//                      />
//                      <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                         Menu
//                      </h2>
//                   </div>
//                   <button
//                      onClick={closeMobileMenu}
//                      className="p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm"
//                      aria-label="Close menu"
//                   >
//                      <svg
//                         className="w-5 h-5 text-gray-600 dark:text-gray-300"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                      >
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            strokeWidth={2}
//                            d="M6 18L18 6M6 6l12 12"
//                         />
//                      </svg>
//                   </button>
//                </div>

//                {/* Mobile Menu Items */}
//                <div className="flex flex-col p-6 space-y-3 h-full overflow-y-auto bg-transparent">
//                   <div className="space-y-3">
//                      {/* Home */}
//                      <MobileNavItem
//                         to="/"
//                         sectionId="home"
//                         onClick={closeMobileMenu}
//                      >
//                         <span className="flex items-center gap-3">
//                            <span className="text-lg">🏠</span>
//                            <span>Home</span>
//                         </span>
//                      </MobileNavItem>

//                      {/* Services */}
//                      <MobileNavItem
//                         to="/#services"
//                         sectionId="services"
//                         onClick={closeMobileMenu}
//                      >
//                         <span className="flex items-center gap-3">
//                            <span className="text-lg">🛠️</span>
//                            <span>Services</span>
//                         </span>
//                      </MobileNavItem>

//                      {/* About Us */}
//                      <MobileNavItem to="/#about" sectionId="about" onClick={closeMobileMenu}>
//                         <span className="flex items-center gap-3">
//                            <span className="text-lg">ℹ️</span>
//                            <span>About Us</span>
//                         </span>
//                      </MobileNavItem>

//                      {/* Contact Us */}
//                      <MobileNavItem to="/#contact" sectionId="contact" onClick={closeMobileMenu}>
//                         <span className="flex items-center gap-3">
//                            <span className="text-lg">📞</span>
//                            <span>Contact Us</span>
//                         </span>
//                      </MobileNavItem>

//                      {/* FAQ */}
//                      <MobileNavItem to="/#faq" sectionId="faq" onClick={closeMobileMenu}>
//                         <span className="flex items-center gap-3">
//                            <span className="text-lg">❓</span>
//                            <span>FAQ's</span>
//                         </span>
//                      </MobileNavItem>
//                   </div>

//                   {/* Divider */}
//                   <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent dark:via-gray-600 my-4"></div>

//                   {/* Book Now Button - Hidden */}
//                   {/* <button
//                      onClick={() => {
//                         setIsBookOpen(true)
//                         closeMobileMenu()
//                      }}
//                      className="w-full px-4 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-center hover:shadow-xl hover:scale-[1.02] transition-all duration-200 shadow-lg"
//                   >
//                      📅 Book Now
//                   </button> */}

//                   {/* Job as Maid Button */}
//                   <Link
//                      to="/register-maid"
//                      className="w-full px-4 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold text-center hover:shadow-xl hover:scale-[1.02] transition-all duration-200 shadow-lg"
//                      onClick={closeMobileMenu}
//                   >
//                      👥 Job as Maid
//                   </Link>

//                   {/* Footer Info */}
//                   <div className="mt-auto pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
//                      <p className="font-medium">
//                         Professional Cleaning Services
//                      </p>
//                      <p>📍 Mumbai & Nearby Areas</p>
//                   </div>
//                </div>
//             </div>
//          </nav>
//          <BookNowModal
//             isOpen={isBookOpen}
//             onClose={() => setIsBookOpen(false)}
//          />
//       </>
//    )
// }


import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BookNowModal from './BookNowModal'
import logo from '../assets/logo.jpeg'

// Navigation Menu Component
function NavMenu({ setIsBookOpen }) {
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

   const NavItem = ({
      to,
      sectionId,
      children,
      isActive = false,
      cta = false,
      onClick,
   }) => {
      const baseClasses = 'relative group transition-all duration-300 ease-out font-medium'
      const colorClasses = isActive
         ? 'text-blue-600 dark:text-blue-400'
         : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
      const ctaClasses = cta
         ? 'px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/25 hover:scale-105 transform transition-all duration-300 border border-transparent hover:border-white/20'
         : ''
      const combinedClasses = `${baseClasses} ${colorClasses} ${ctaClasses}`

      const handleClick = (e) => {
         if (onClick) {
            e.preventDefault()
            onClick(e)
            return
         }
         if (isHomePage && sectionId) {
            handleNavClick(sectionId, e)
         }
      }

      if (onClick || (isHomePage && sectionId)) {
         return (
            <a
               href={onClick ? '#' : `#${sectionId}`}
               className={combinedClasses}
               onClick={handleClick}
            >
               {children}
               {!cta && (
                  <>
                     <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
                     <span className="absolute inset-0 rounded-lg bg-blue-50 dark:bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
                  </>
               )}
            </a>
         )
      }

      return (
         <Link to={to} className={combinedClasses}>
            {children}
            {!cta && (
               <>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
                  <span className="absolute inset-0 rounded-lg bg-blue-50 dark:bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
               </>
            )}
         </Link>
      )
   }

   return (
      <div className="hidden lg:flex gap-2 xl:gap-4 font-medium">
         <NavItem to="/" sectionId="home" isActive={location.pathname === '/'}>
            <span className="px-3 py-2">Home</span>
         </NavItem>
         <NavItem
            to="/#services"
            sectionId="services"
            isActive={
               location.pathname === '/' && location.hash === '#services'
            }
         >
            <span className="px-3 py-2">Services</span>
         </NavItem>
         <NavItem
            to="/about"
            sectionId="about"
            isActive={location.pathname === '/about'}
         >
            <span className="px-3 py-2">About Us</span>
         </NavItem>
         <NavItem
            to="/contact"
            sectionId="contact"
            isActive={location.pathname === '/contact'}
         >
            <span className="px-3 py-2">Contact</span>
         </NavItem>
         <NavItem
            to="/faq"
            sectionId="faq"
            isActive={location.pathname === '/faq'}
         >
            <span className="px-3 py-2">FAQ's</span>
         </NavItem>
         <NavItem
            to={import.meta.env.VITE_ADMIN_URL || "http://localhost:5174/admin/login"}
            isActive={false}
            cta
            onClick={(e) => {
               e.preventDefault()
               const adminUrl = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174/admin/login"
               window.location.href = adminUrl
            }}
         >
            Dashboard
         </NavItem>
      </div>
   )
}

// Mobile Navigation Item Component
function MobileNavItem({ to, sectionId, children, onClick, icon }) {
   const location = useLocation()
   const isHomePage = location.pathname === '/'
   const isActive = (location.pathname === to) || (isHomePage && sectionId && location.hash === `#${sectionId}`)

   const handleClick = (e) => {
      // If we're on home page and item has sectionId, scroll to section
      if (isHomePage && sectionId) {
         e.preventDefault()
         const element = document.getElementById(sectionId)
         if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
         }
      }
      // Always call onClick to close menu
      onClick && onClick()
   }

   const baseClasses = `block w-full px-5 py-4 rounded-2xl font-medium transition-all duration-300 transform hover:scale-[1.02] ${isActive
      ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-600 dark:text-blue-400 shadow-lg border border-blue-200/50 dark:border-blue-700/50'
      : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-md'
      }`

   // For home page sections, use anchor tags
   if (isHomePage && sectionId) {
      return (
         <a
            href={`#${sectionId}`}
            className={baseClasses}
            onClick={handleClick}
         >
            <span className="flex items-center gap-4">
               <span className="text-xl flex-shrink-0">{icon}</span>
               <span className="font-semibold">{children}</span>
               {isActive && (
                  <span className="ml-auto">
                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                     </svg>
                  </span>
               )}
            </span>
         </a>
      )
   }

   // For other pages, use React Router Link
   return (
      <Link to={to} className={baseClasses} onClick={onClick}>
         <span className="flex items-center gap-4">
            <span className="text-xl flex-shrink-0">{icon}</span>
            <span className="font-semibold">{children}</span>
            {isActive && (
               <span className="ml-auto">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
               </span>
            )}
         </span>
      </Link>
   )
}

export default function Navbar() {
   const [isDarkMode, setIsDarkMode] = useState(false)
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
   const [scrolled, setScrolled] = useState(false)
   const location = useLocation()
   const [isBookOpen, setIsBookOpen] = useState(false)

   useEffect(() => {
      // Check for saved theme preference or default to light mode
      const savedTheme = localStorage.getItem('theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

      if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
         setIsDarkMode(true)
         document.documentElement.classList.add('dark')
      } else {
         setIsDarkMode(false)
         document.documentElement.classList.remove('dark')
      }
   }, [])

   useEffect(() => {
      // Handle scroll effect
      const handleScroll = () => {
         setScrolled(window.scrollY > 20)
      }

      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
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

   const toggleMobileMenu = () => {
      setIsMobileMenuOpen(!isMobileMenuOpen)
   }

   const closeMobileMenu = () => {
      setIsMobileMenuOpen(false)
   }

   return (
      <>
         {/* Spacer div to prevent content from hiding behind fixed navbar */}
         <div className="h-12 md:h-14"></div>

         <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-xl border-b border-white/10'
            : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex items-center justify-between h-16 md:h-20">
                  {/* Logo */}
                  <div className="flex items-center flex-shrink-0">
                     <Link
                        to="/"
                        className="flex items-center gap-3 group hover:scale-105 transition-all duration-300 cursor-pointer"
                     >
                        <div className="relative">
                           <img
                              src={logo}
                              alt="Dream Cleaners Logo"
                              className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                           />
                           <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <div className="hidden sm:block">
                           <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 bg-clip-text text-transparent">
                              Dream Cleaners
                           </h1>
                           <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                              Professional Cleaning
                           </p>
                        </div>
                     </Link>
                  </div>

                  {/* Desktop Menu */}
                  <div className="hidden lg:flex items-center gap-8">
                     <NavMenu setIsBookOpen={setIsBookOpen} />
                  </div>

                  {/* Right Side Controls */}
                  <div className="flex items-center gap-2 sm:gap-3">
                     {/* Dark Mode Toggle */}
                     <button
                        onClick={toggleDarkMode}
                        className="p-3 rounded-full bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 shadow-sm hover:shadow-md backdrop-blur-sm"
                        aria-label="Toggle dark mode"
                     >
                        <div className="relative">
                           {isDarkMode ? (
                              <svg className="w-5 h-5 text-yellow-500 transition-transform duration-300 hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                              </svg>
                           ) : (
                              <svg className="w-5 h-5 text-gray-600 transition-transform duration-300 hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                              </svg>
                           )}
                        </div>
                     </button>

                     {/* Mobile Menu Button */}
                     <button
                        onClick={toggleMobileMenu}
                        className="lg:hidden p-3 rounded-full bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 shadow-sm hover:shadow-md backdrop-blur-sm"
                        aria-label="Toggle mobile menu"
                     >
                        <svg
                           className={`w-6 h-6 text-gray-600 dark:text-gray-300 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-180' : ''
                              }`}
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           {isMobileMenuOpen ? (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                           ) : (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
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
               className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300"
               onClick={closeMobileMenu}
            />
         )}

         {/* Mobile Menu */}
         <div
            className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-500 ease-out z-50 lg:hidden border-l border-gray-200 dark:border-gray-700 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
               }`}
         >
            {/* Mobile Menu Header */}
            <div className="relative">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent"></div>
               <div className="relative flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex items-center gap-3">
                     <img
                        src={logo}
                        alt="Dream Cleaners Logo"
                        className="h-10 w-10 object-contain rounded-xl shadow-lg"
                     />
                     <div>
                        <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                           Menu
                        </h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                           Navigation
                        </p>
                     </div>
                  </div>
                  <button
                     onClick={closeMobileMenu}
                     className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 shadow-sm"
                     aria-label="Close menu"
                  >
                     <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                     </svg>
                  </button>
               </div>
            </div>

            {/* Mobile Menu Items */}
            <div className="flex flex-col h-full overflow-y-auto">
               <div className="flex-1 px-6 py-8 space-y-4">
                  <MobileNavItem to="/" sectionId="home" onClick={closeMobileMenu} icon="🏠">
                     Home
                  </MobileNavItem>

                  <MobileNavItem to="/#services" sectionId="services" onClick={closeMobileMenu} icon="🛠️">
                     Services
                  </MobileNavItem>

                  <MobileNavItem to="/about" sectionId="about" onClick={closeMobileMenu} icon="ℹ️">
                     About Us
                  </MobileNavItem>

                  <MobileNavItem to="/contact" sectionId="contact" onClick={closeMobileMenu} icon="📞">
                     Contact
                  </MobileNavItem>

                  <MobileNavItem to="/faq" sectionId="faq" onClick={closeMobileMenu} icon="❓">
                     FAQ's
                  </MobileNavItem>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent my-8"></div>

                  {/* Admin Dashboard Button */}
                  <button
                     onClick={() => {
                        closeMobileMenu()
                        const adminUrl = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174/admin/login"
                        window.location.href = adminUrl
                     }}
                     className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl font-semibold text-center hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center justify-center gap-3"
                  >
                     <span className="text-xl">🔐</span>
                     <span>Admin Dashboard</span>
                  </button>

                  {/* Action Buttons */}
                  <div className="space-y-4">
                     <button
                        onClick={() => {
                           setIsBookOpen(true)
                           closeMobileMenu()
                        }}
                        className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white rounded-2xl font-semibold text-center hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center justify-center gap-3"
                     >
                        <span className="text-xl">📅</span>
                        <span>Book Cleaning Service</span>
                     </button>

                     <Link
                        to="/register-maid"
                        className="w-full px-6 py-4 bg-gradient-to-r from-emerald-600 to-green-700 text-white rounded-2xl font-semibold text-center hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center justify-center gap-3"
                        onClick={closeMobileMenu}
                     >
                        <span className="text-xl">👥</span>
                        <span>Join Our Team</span>
                     </Link>
                  </div>
               </div>

               {/* Footer Info */}
               <div className="px-6 py-6 bg-gradient-to-t from-gray-50 to-transparent dark:from-gray-800/50 border-t border-gray-200/50 dark:border-gray-700/50">
                  <div className="text-center space-y-2">
                     <p className="font-semibold text-gray-800 dark:text-gray-200">
                        Professional Cleaning Services
                     </p>
                     <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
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

         <BookNowModal
            isOpen={isBookOpen}
            onClose={() => setIsBookOpen(false)}
         />
      </>
   )
}