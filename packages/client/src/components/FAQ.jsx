// export default function FAQ() {
//    const faqs = [
//       {
//          q: 'How do I book a service?',
//          a: 'Click Book Now on the home section, choose your service, and select a schedule.',
//       },
//       {
//          q: 'Are your maids verified?',
//          a: 'Yes. All staff undergo background checks and training before onboarding.',
//       },
//       {
//          q: 'What areas do you serve?',
//          a: 'We currently serve all major areas in Mumbai and nearby pincodes.',
//       },
//       {
//          q: 'What if I need to reschedule?',
//          a: 'You can reschedule up to 24 hours before the appointment without any fees.',
//       },
//    ]

//    return (
//       <section className="px-10 py-16 bg-white dark:bg-gray-900">
//          <div className="max-w-4xl mx-auto">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white text-center mb-8">
//                FAQs
//             </h2>
//             <div className="divide-y divide-gray-200 dark:divide-gray-700 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800">
//                {faqs.map((item, idx) => (
//                   <details key={idx} className="group">
//                      <summary className="list-none cursor-pointer select-none flex items-center justify-between gap-4 p-4 md:p-5 bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
//                         <span className="text-gray-800 dark:text-gray-200 font-medium">
//                            {item.q}
//                         </span>
//                         <svg
//                            className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform"
//                            fill="none"
//                            stroke="currentColor"
//                            viewBox="0 0 24 24"
//                         >
//                            <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M19 9l-7 7-7-7"
//                            />
//                         </svg>
//                      </summary>
//                      <div className="p-4 md:p-5 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-900">
//                         {item.a}
//                      </div>
//                   </details>
//                ))}
//             </div>
//          </div>
//       </section>
//    )
// }
import { useState } from 'react';

export default function FAQ() {
   const [openIndex, setOpenIndex] = useState(null);

   const faqs = [
      {
         q: 'How do I book a service?',
         a: 'Booking is simple and quick! Click the "Book Now" button on our homepage, select your desired service (house cleaning, deep cleaning, or maintenance), choose your preferred date and time slot, and confirm your booking. You\'ll receive an instant confirmation via SMS and email with all the details.',
         icon: '📅'
      },
      {
         q: 'Are your maids verified and trained?',
         a: 'Absolutely! Every team member undergoes a comprehensive 3-step verification process including background checks, identity verification, and reference checks. They also complete our specialized training program covering cleaning techniques, safety protocols, and customer service standards before their first assignment.',
         icon: '✅'
      },
      {
         q: 'What areas do you serve?',
         a: 'We proudly serve all major areas across Mumbai including South Mumbai, Central Mumbai, Western Suburbs (Bandra to Borivali), Eastern Suburbs (Chembur to Thane), and Navi Mumbai. We also cover nearby pincodes within a 25km radius. Check our service area map for specific locations.',
         icon: '📍'
      },
      {
         q: 'What if I need to reschedule or cancel?',
         a: 'We understand plans change! You can reschedule or cancel your appointment up to 24 hours before the scheduled time without any charges. For same-day changes, a small convenience fee may apply. Use our mobile app or call our support team for instant modifications.',
         icon: '🔄'
      },
      {
         q: 'What cleaning supplies do you use?',
         a: 'We use only eco-friendly, non-toxic cleaning products that are safe for your family and pets. Our supplies are included in the service cost. If you have specific product preferences or allergies, just let us know during booking and we\'ll accommodate your needs.',
         icon: '🧽'
      },
      {
         q: 'How much does the service cost?',
         a: 'Our pricing is transparent and competitive, starting from ₹299 for basic cleaning. Costs vary based on home size, service type, and frequency. Regular customers enjoy up to 20% discounts. Get an instant quote on our website by entering your requirements.',
         icon: '💰'
      },
      {
         q: 'What if I\'m not satisfied with the service?',
         a: 'Your satisfaction is our priority! We offer a 100% satisfaction guarantee. If you\'re not completely happy with our service, we\'ll return within 24 hours to make it right at no extra cost. You can also rate and review each service through our app.',
         icon: '⭐'
      },
      {
         q: 'Do I need to be home during the service?',
         a: 'While we recommend being present for the first service, it\'s not mandatory for regular cleanings. Many customers provide access instructions for our trusted team. We\'ll send you before and after photos, and you can track progress through our real-time updates.',
         icon: '🏠'
      }
   ];

   const toggleFAQ = (index) => {
      setOpenIndex(openIndex === index ? null : index);
   };

   return (
      <section className="px-6 py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
         <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
               <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-6">
                  <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
               </div>
               <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
                  Frequently Asked Questions
               </h2>
               <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Got questions? We've got answers! Find everything you need to know about our cleaning services.
               </p>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4">
               {faqs.map((item, idx) => (
                  <div
                     key={idx}
                     className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-900/20"
                  >
                     <button
                        onClick={() => toggleFAQ(idx)}
                        className="w-full text-left p-6 md:p-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                        aria-expanded={openIndex === idx}
                     >
                        <div className="flex items-center justify-between gap-4">
                           <div className="flex items-center gap-4">
                              <div className="flex-shrink-0 w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-lg">
                                 {item.icon}
                              </div>
                              <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-100 pr-4">
                                 {item.q}
                              </h3>
                           </div>
                           <div className={`flex-shrink-0 transform transition-transform duration-300 ${
                              openIndex === idx ? 'rotate-180' : ''
                           }`}>
                              <svg
                                 className="w-6 h-6 text-blue-600 dark:text-blue-400"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                 />
                              </svg>
                           </div>
                        </div>
                     </button>
                     
                     <div className={`overflow-hidden transition-all duration-300 ${
                        openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                     }`}>
                        <div className="px-6 md:px-8 pb-6 md:pb-8">
                           <div className="ml-14 pt-2 border-l-2 border-blue-100 dark:border-blue-900/30 pl-6">
                              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                 {item.a}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
               <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-100 dark:border-gray-700/50">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                     Still have questions?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
                     Our friendly support team is here to help you 24/7. Get in touch and we'll respond within minutes.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                     <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        Live Chat
                     </button>
                     <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email Support
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}