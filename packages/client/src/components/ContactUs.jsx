import config from '../config/env.js'
export default function ContactUs() {
   return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
         {/* Hero Section */}
         <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-16 sm:py-20 md:py-24 text-center">
            <div className="max-w-4xl mx-auto">
               <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                     Contact Us
                  </span>
               </h1>
               <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  Get in touch with us through any of these channels. We're here
                  to help!
               </p>
            </div>
         </section>

         {/* Contact Information Grid */}
         <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16">
            <div className="max-w-6xl mx-auto">
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                  {/* Phone */}
                  <div className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-white/20 dark:border-gray-700/20">
                     <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-blue-500/25 transition-shadow duration-300">
                           <svg
                              className="w-10 h-10 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth="2"
                                 d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                              />
                           </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                           Phone
                        </h3>
                        <div className="space-y-2">
                           <a
                              href="tel:+918879184339"
                              className="block text-lg text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                           >
                              {config.contact.phone.primary}
                           </a>
                           <a
                              href="tel:+919867627730'"
                              className="block text-lg text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                           >
                              {config.contact.phone.secondary}
                           </a>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                           Available 24/7
                        </p>
                     </div>
                  </div>

                  {/* Email */}
                  <div className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-white/20 dark:border-gray-700/20">
                     <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-purple-500/25 transition-shadow duration-300">
                           <svg
                              className="w-10 h-10 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth="2"
                                 d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                              />
                           </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                           Email
                        </h3>
                        <div className="space-y-2">
                           <a
                              href="mailto:trilokzha456@gmail.com"
                              className="block text-lg text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                           >
                              trilokzha456@gmail.com
                           </a>
                           <a
                              href="mailto:support@dreamcleaners.com"
                              className="block text-lg text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                           >
                              Mumbai@gamil.com
                           </a>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                           Response within 2 hours
                        </p>
                     </div>
                  </div>

                  {/* Location */}
                  <div className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-white/20 dark:border-gray-700/20 md:col-span-2 lg:col-span-1">
                     <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-green-500/25 transition-shadow duration-300">
                           <svg
                              className="w-10 h-10 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth="2"
                                 d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth="2"
                                 d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                           </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                           Location
                        </h3>
                        <div className="text-gray-600 dark:text-gray-300 space-y-1">
                           <p className="font-semibold">
                              Dream Cleaners Pvt. Ltd.
                           </p>
                           {/* <p>123 Business Park, Andheri West</p>
                           <p>Mumbai, Maharashtra 400058</p> */}
                           <p className="text-gray-500">
                              {config.contact.address.line1}
                           </p>
                           <p className="text-gray-500">
                              {config.contact.address.line2}
                           </p>
                           <p className="text-gray-500">
                              {config.contact.address.city},{' '}
                              {config.contact.address.state}{' '}
                              {config.contact.address.postalCode}
                           </p>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                           Visit by appointment
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Social Media Section */}
         <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16">
            <div className="max-w-4xl mx-auto text-center">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-8 sm:mb-12">
                  Follow Us
               </h2>
               <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                  {/* Facebook */}
                  <a
                     href="https://www.facebook.com/people/Trilok-Jha/pfbid0wkUywjfemEK7PYyfQG1MXAj7X1quMhtrcGZ1cAwkbNkaivzzZyqPtZySf1k7qEr8l/?rdid=JqmFgznSChQK6HHT&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1H61aYov6Q%2F"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 dark:border-gray-700/20"
                  >
                     <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-blue-600/25 transition-shadow duration-300">
                        <svg
                           className="w-8 h-8 text-white"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                     </div>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">
                        Facebook
                     </p>
                  </a>

                  {/* Instagram */}
                  <a
                     href="https://www.instagram.com/dreamcoleanindia?igsh=YzljYTk1ODg3Zg=="
                     target="_blank"
                     rel="noopener noreferrer"
                     className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 dark:border-gray-700/20"
                  >
                     <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-pink-500/25 transition-shadow duration-300">
                        <svg
                           className="w-8 h-8 text-white"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.281h-1.281v1.281h1.281V7.707zm-3.323 1.281c-2.026 0-3.323 1.297-3.323 3.323s1.297 3.323 3.323 3.323 3.323-1.297 3.323-3.323-1.297-3.323-3.323-3.323z" />
                        </svg>
                     </div>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">
                        Instagram
                     </p>
                  </a>

                  {/* Twitter */}
                  {/* <a href="https://twitter.com/dreamcleaners" target="_blank" rel="noopener noreferrer" className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 dark:border-gray-700/20">
                     <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-blue-400/25 transition-shadow duration-300">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                        </svg>
                     </div>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">Twitter</p>
                  </a> */}

                  {/* LinkedIn */}
                  {/* <a href="https://linkedin.com/company/dreamcleaners" target="_blank" rel="noopener noreferrer" className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 dark:border-gray-700/20">
                     <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-blue-700/25 transition-shadow duration-300">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                     </div>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">LinkedIn</p>
                  </a> */}

                  {/* WhatsApp */}
                  <a
                     href="https://wa.me/+918879184339"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 dark:border-gray-700/20"
                  >
                     <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-green-500/25 transition-shadow duration-300">
                        <svg
                           className="w-8 h-8 text-white"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                        </svg>
                     </div>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">
                        WhatsApp
                     </p>
                  </a>

                  {/* YouTube */}
                  {/* <a href="https://youtube.com/@dreamcleaners" target="_blank" rel="noopener noreferrer" className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 dark:border-gray-700/20">
                     <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-red-500/25 transition-shadow duration-300">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                     </div>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">YouTube</p>
                  </a> */}
               </div>
            </div>
         </section>
      </div>
   )
}
