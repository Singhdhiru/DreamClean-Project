export default function AboutUs() {
   return (
      <div className="min-h-screen">
         {/* Hero Section */}
         <section className="relative px-10 py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-7xl mx-auto text-center">
               <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                     About Dream Cleaners
                  </span>
               </h1>
               <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  We're more than just a cleaning service. We're your trusted
                  partner in creating comfortable, healthy, and beautiful living
                  spaces for families across Mumbai.
               </p>
            </div>
         </section>

         {/* Story Section */}
         <section className="px-10 py-20">
            <div className="max-w-7xl mx-auto">
               <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-6">
                     <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
                        Our Story
                     </h2>
                     <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        Founded in 2020, Dream Cleaners began with a simple
                        mission: to provide reliable, professional cleaning
                        services that make a real difference in people's lives.
                        What started as a small team of dedicated professionals
                        has grown into Mumbai's most trusted name in home care
                        services.
                     </p>
                     <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        We understand that every home is unique, and every
                        family has different needs. That's why we offer
                        personalized solutions, from regular housekeeping to
                        specialized care services, all delivered with the
                        highest standards of professionalism and care.
                     </p>
                  </div>
                  <div className="relative">
                     <div className="bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl p-2">
                        <img
                           src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                           alt="Professional cleaning team"
                           className="w-full h-96 object-cover rounded-xl"
                        />
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Mission & Values */}
         <section className="px-10 py-20 bg-gray-50 dark:bg-gray-800">
            <div className="max-w-7xl mx-auto">
               <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                     Our Mission & Values
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                     We're driven by core values that guide everything we do
                  </p>
               </div>

               <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-2xl shadow-lg">
                     <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg
                           className="w-8 h-8 text-blue-600 dark:text-blue-400"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                           />
                        </svg>
                     </div>
                     <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                        Trust & Reliability
                     </h3>
                     <p className="text-gray-600 dark:text-gray-300">
                        We build lasting relationships based on trust,
                        transparency, and consistent quality service delivery.
                     </p>
                  </div>

                  <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                     <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg
                           className="w-8 h-8 text-purple-600"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                           />
                        </svg>
                     </div>
                     <h3 className="text-xl font-semibold text-gray-800 mb-4">
                        Care & Compassion
                     </h3>
                     <p className="text-gray-600">
                        We treat every client like family, providing care with
                        empathy, understanding, and genuine concern for their
                        well-being.
                     </p>
                  </div>

                  <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                     <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg
                           className="w-8 h-8 text-green-600"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                           />
                        </svg>
                     </div>
                     <h3 className="text-xl font-semibold text-gray-800 mb-4">
                        Excellence
                     </h3>
                     <p className="text-gray-600">
                        We strive for excellence in every task, continuously
                        improving our services and exceeding expectations.
                     </p>
                  </div>
               </div>
            </div>
         </section>

         {/* Team Section */}
         <section className="px-10 py-20">
            <div className="max-w-7xl mx-auto">
               <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="relative">
                     <div className="bg-gradient-to-br from-purple-400 to-blue-400 rounded-2xl p-2">
                        <img
                           src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                           alt="Our professional team"
                           className="w-full h-96 object-cover rounded-xl"
                        />
                     </div>
                  </div>
                  <div className="space-y-6">
                     <h2 className="text-4xl font-bold text-gray-800">
                        Our Team
                     </h2>
                     <p className="text-lg text-gray-600 leading-relaxed">
                        Our team consists of highly trained, experienced
                        professionals who are passionate about what they do.
                        Each member undergoes rigorous training and background
                        checks to ensure the highest standards of service and
                        safety.
                     </p>
                     <p className="text-lg text-gray-600 leading-relaxed">
                        We believe in continuous learning and development,
                        regularly updating our team's skills and knowledge to
                        provide the best possible service to our clients.
                     </p>
                     <div className="grid grid-cols-2 gap-6 pt-4">
                        <div className="text-center">
                           <div className="text-3xl font-bold text-blue-600">
                              100+
                           </div>
                           <div className="text-gray-600">
                              Trained Professionals
                           </div>
                        </div>
                        <div className="text-center">
                           <div className="text-3xl font-bold text-purple-600">
                              5+
                           </div>
                           <div className="text-gray-600">
                              Years of Experience
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Why Choose Us */}
         <section className="px-10 py-20 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="max-w-7xl mx-auto text-center">
               <h2 className="text-4xl font-bold text-gray-800 mb-12">
                  Why Families Choose Us
               </h2>

               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="p-6">
                     <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-6 h-6 text-blue-600"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                           />
                        </svg>
                     </div>
                     <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        Verified Staff
                     </h3>
                     <p className="text-gray-600 text-sm">
                        All our professionals are thoroughly vetted and
                        background checked
                     </p>
                  </div>

                  <div className="p-6">
                     <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-6 h-6 text-purple-600"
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
                     <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        24/7 Support
                     </h3>
                     <p className="text-gray-600 text-sm">
                        Round-the-clock customer support for all your needs
                     </p>
                  </div>

                  <div className="p-6">
                     <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-6 h-6 text-green-600"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                           />
                        </svg>
                     </div>
                     <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        Quality Guarantee
                     </h3>
                     <p className="text-gray-600 text-sm">
                        We guarantee satisfaction with all our services
                     </p>
                  </div>

                  <div className="p-6">
                     <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-6 h-6 text-orange-600"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                           />
                        </svg>
                     </div>
                     <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        Fast Service
                     </h3>
                     <p className="text-gray-600 text-sm">
                        Quick response times and efficient service delivery
                     </p>
                  </div>
               </div>
            </div>
         </section>

         {/* CTA Section */}
         <section className="px-10 py-20 bg-gradient-to-r from-blue-600 to-purple-600">
            <div className="max-w-4xl mx-auto text-center text-white">
               <h2 className="text-4xl font-bold mb-6">
                  Ready to Experience the Difference?
               </h2>
               <p className="text-xl mb-8 opacity-90">
                  Join thousands of satisfied families who trust Dream Cleaners
                  with their home care needs.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
                     Book a Service
                  </button>
                  <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200">
                     Contact Us
                  </button>
               </div>
            </div>
         </section>
      </div>
   )
}
