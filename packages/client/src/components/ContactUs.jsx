export default function ContactUs() {
   return (
      <div className="min-h-screen">
         {/* Hero Section */}
         <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 md:py-20 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Contact Us
               </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               Get in touch with our team for any questions about our services,
               bookings, or support.
            </p>
         </section>

         {/* Contact Content */}
         <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
               {/* Contact Information */}
               <div className="space-y-6 sm:space-y-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6 sm:mb-8">
                     Get In Touch
                  </h2>

                  {/* Phone */}
                  <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                     <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                           className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                           />
                        </svg>
                     </div>
                     <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-1 sm:mb-2">
                           Phone
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-1">
                           +91 98765 43210
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                           +91 87654 32109
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 sm:mt-2">
                           Available 24/7 for urgent bookings
                        </p>
                     </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                     <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                           className="w-6 h-6 text-purple-600 dark:text-purple-400"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                           />
                        </svg>
                     </div>
                     <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                           Email
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-1">
                           info@dreamcleaners.com
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                           support@dreamcleaners.com
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                           Response within 2 hours
                        </p>
                     </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                     <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                           className="w-6 h-6 text-green-600 dark:text-green-400"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                           />
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                           />
                        </svg>
                     </div>
                     <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                           Office Address
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-1">
                           Dream Cleaners Pvt. Ltd.
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                           123 Business Park, Andheri West
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                           Mumbai, Maharashtra 400058
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                           Visit by appointment only
                        </p>
                     </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                     <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                           className="w-6 h-6 text-orange-600 dark:text-orange-400"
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
                     <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                           Business Hours
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-1">
                           Monday - Friday: 8:00 AM - 8:00 PM
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 mb-1">
                           Saturday: 9:00 AM - 6:00 PM
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                           Sunday: 10:00 AM - 4:00 PM
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                           Emergency services available 24/7
                        </p>
                     </div>
                  </div>
               </div>

               {/* Contact Form */}
               <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6">
                     Send us a Message
                  </h2>

                  <form className="space-y-4 sm:space-y-6">
                     <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                           <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              First Name
                           </label>
                           <input
                              type="text"
                              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                              placeholder="Enter your first name"
                           />
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Last Name
                           </label>
                           <input
                              type="text"
                              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                              placeholder="Enter your last name"
                           />
                        </div>
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                           Email
                        </label>
                        <input
                           type="email"
                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                           placeholder="Enter your email"
                        />
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                           Phone
                        </label>
                        <input
                           type="tel"
                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                           placeholder="Enter your phone number"
                        />
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                           Service Type
                        </label>
                        <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                           <option value="">Select a service</option>
                           <option value="regular">Regular Cleaning</option>
                           <option value="deep">Deep Cleaning</option>
                           <option value="kitchen">Kitchen Cleaning</option>
                           <option value="bathroom">Bathroom Cleaning</option>
                           <option value="office">Office Cleaning</option>
                           <option value="other">Other</option>
                        </select>
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                           Message
                        </label>
                        <textarea
                           rows="4"
                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                           placeholder="Tell us about your requirements..."
                        ></textarea>
                     </div>

                     <button
                        type="submit"
                        className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-300 transform text-lg"
                     >
                        Send Message
                     </button>
                  </form>
               </div>
            </div>
         </section>

         {/* Map Section */}
         <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto text-center">
               <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6 sm:mb-8">
                  Find Us
               </h2>
               <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-64 sm:h-80 md:h-96 flex items-center justify-center">
                  <div className="text-center">
                     <svg
                        className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                     </svg>
                     <p className="text-gray-600 dark:text-gray-300">
                        Interactive Map Coming Soon
                     </p>
                     <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        123 Business Park, Andheri West, Mumbai
                     </p>
                  </div>
               </div>
            </div>
         </section>
      </div>
   )
}
