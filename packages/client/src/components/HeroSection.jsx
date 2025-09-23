import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import BookNowModal from './BookNowModal'
import Services from './Services'
import AboutUs from './AboutUs'
import ContactUs from './ContactUs'
import FAQ from './FAQ'
import ChatWidget from './ChatWidget'
import config from '../config/env.js'
import { LOCALITIES } from '../config/location.js'

export default function HeroSection() {
   const [showLearnMore, setShowLearnMore] = useState(false)
   const [isBookOpen, setIsBookOpen] = useState(false)
   return (
      <div>
         <Navbar />

         {/* Hero Section */}
         <section
            id="home"
            className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 md:py-20 gap-8 sm:gap-12 lg:gap-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 min-h-[90vh] sm:min-h-screen"
         >
            {/* Left Content */}
            <div className="flex-1 space-y-6 sm:space-y-8 w-full max-w-2xl lg:max-w-none">
               <div className="space-y-3 sm:space-y-4">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                     {config.company.tagline}{' '}
                     <span className="relative">
                        <span className="absolute bottom-0 left-0 w-full h-2 sm:h-3 bg-gradient-to-r from-blue-500 to-purple-500 -z-10 rounded-full"></span>
                     </span>{' '}
                     in{' '}
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                        {config.company.location}
                     </span>
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
                     {config.company.description}
                  </p>
               </div>

               <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                  {/* <button 
                     onClick={() => setIsBookOpen(true)}
                     className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 transform text-base sm:text-lg"
                  >
                     Book Now
                  </button> */}
                  <button
                     onClick={() => setIsBookOpen(true)}
                     className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 hover:ring-4 hover:ring-blue-300/30 transition-all duration-300 transform text-base sm:text-lg"
                  >
                     Book Now
                  </button>
                  {/* <button
                     onClick={() => setShowLearnMore(!showLearnMore)}
                     className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 text-base sm:text-lg"
                  >
                     {showLearnMore ? 'Show Less' : 'Learn More'}
                  </button> */}
                  <Link
                     to="/register-maid"
                     className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 transform text-base sm:text-lg text-center inline-block"
                  >
                     Job as Maid
                  </Link>
               </div>

               {/* Trust Indicators */}
               <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 pt-4">
                  <div className="flex items-center gap-2">
                     <div className="w-2 sm:w-3 h-2 sm:h-3 bg-green-500 rounded-full"></div>
                     <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        Verified Workers
                     </span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-2 sm:w-3 h-2 sm:h-3 bg-blue-500 rounded-full"></div>
                     <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        24/7 Support
                     </span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-2 sm:w-3 h-2 sm:h-3 bg-purple-500 rounded-full"></div>
                     <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        Instant Booking
                     </span>
                  </div>
               </div>
            </div>

            {/* Right Image */}
            <div className="flex-1 relative w-full max-w-lg lg:max-w-none mx-auto">
               <div className="relative">
                  {/* Background decoration */}
                  <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 blur-xl"></div>
                  <div className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 w-32 sm:w-48 h-32 sm:h-48 bg-gradient-to-tr from-purple-400 to-blue-400 rounded-full opacity-20 blur-xl"></div>

                  {/* Main image container */}
                  <div className="relative border-2 sm:border-4 border-gradient-to-r from-blue-500 to-purple-500 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                     <img
                        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                        alt="Professional Maid Service"
                        className="w-full h-auto object-cover"
                     />
                     {/* Overlay with service highlights */}
                     <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-6">
                        <div className="text-white">
                           <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">
                              Professional Housekeeping
                           </h3>
                           <p className="text-xs sm:text-sm opacity-90">
                              Trained & Certified Staff
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Learn More Expandable Section */}
         {showLearnMore && (
            <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 border-t border-blue-100 dark:border-gray-700">
               <div className="max-w-6xl mx-auto">
                  <div className="text-center mb-8 sm:mb-12">
                     <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3 sm:mb-4">
                        Why Choose{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                           {config.company.name}
                        </span>
                        ?
                     </h2>
                     <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        Discover what makes us the most trusted maid agency in
                        {config.company.location}
                     </p>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
                     {/* Feature 1 */}
                     <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                           <svg
                              className="w-8 h-8 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                           </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
                           Verified & Trained Staff
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                           All our maids undergo thorough background checks and
                           professional training to ensure the highest quality
                           service.
                        </p>
                     </div>

                     {/* Feature 2 */}
                     <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                           <svg
                              className="w-8 h-8 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                           </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
                           24/7 Support
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                           Round-the-clock customer support to address any
                           concerns or special requests you may have.
                        </p>
                     </div>

                     {/* Feature 3 */}
                     <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                           <svg
                              className="w-8 h-8 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                              />
                           </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
                           Flexible Scheduling
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                           Choose from daily, weekly, or monthly cleaning
                           schedules that fit your lifestyle and preferences.
                        </p>
                     </div>
                  </div>

                  {/* Process Section */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8">
                     <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6 sm:mb-8 text-center">
                        How It{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                           Works
                        </span>
                     </h3>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                        <div className="text-center">
                           <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                              1
                           </div>
                           <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
                              Book Online
                           </h4>
                           <p className="text-gray-600 dark:text-gray-300 text-sm">
                              Choose your service and schedule
                           </p>
                        </div>
                        <div className="text-center">
                           <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                              2
                           </div>
                           <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
                              Get Matched
                           </h4>
                           <p className="text-gray-600 dark:text-gray-300 text-sm">
                              We'll assign the perfect maid
                           </p>
                        </div>
                        <div className="text-center">
                           <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                              3
                           </div>
                           <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
                              Service Day
                           </h4>
                           <p className="text-gray-600 dark:text-gray-300 text-sm">
                              Professional cleaning service
                           </p>
                        </div>
                        <div className="text-center">
                           <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                              4
                           </div>
                           <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
                              Rate & Review
                           </h4>
                           <p className="text-gray-600 dark:text-gray-300 text-sm">
                              Share your experience
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </section>
         )}

         {/* Stats Section */}
         <section className="flex flex-col sm:flex-row justify-around text-center px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 bg-white dark:bg-gray-800 shadow-lg">
            <div className="group hover:scale-105 transition-transform duration-300 mb-6 sm:mb-0">
               <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                  2,100
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                     +
                  </span>
               </h2>
               <p className="text-gray-600 dark:text-gray-300 font-medium text-sm sm:text-base">
                  Certified Workers
               </p>
            </div>
            <div className="group hover:scale-105 transition-transform duration-300 mb-6 sm:mb-0">
               <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                  1,500
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                     +
                  </span>
               </h2>
               <p className="text-gray-600 dark:text-gray-300 font-medium text-sm sm:text-base">
                  Happy Customers
               </p>
            </div>
            <div className="group hover:scale-105 transition-transform duration-300 mb-6 sm:mb-0">
               <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                  {LOCALITIES.length}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                     +
                  </span>
               </h2>
               <p className="text-gray-600 dark:text-gray-300 font-medium text-sm sm:text-base">
                  Service Locations
               </p>
            </div>
         </section>

         {/* Register Maid Section - Now handled by React Router */}

         {/* Services Section */}
         <section
            id="services"
            className="bg-gradient-to-br from-blue-50 to-purple-50"
         >
            <Services />
         </section>

         {/* About Us Section */}
         <section id="about" className="bg-white">
            <AboutUs />
         </section>

         {/* Contact Us Section */}
         <section
            id="contact"
            className="bg-gradient-to-br from-blue-50 to-purple-50"
         >
            <ContactUs />
         </section>

         {/* FAQ Section */}
         <section id="faq" className="bg-white dark:bg-gray-900">
            <FAQ />
         </section>

         {/* Book Now Modal */}
         <BookNowModal
            isOpen={isBookOpen}
            onClose={() => setIsBookOpen(false)}
         />

         {/* Live Chat Widget */}
         <ChatWidget />
      </div>
   )
}
