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
import { useState } from "react";

import { faqData } from "../data/servicesData.js";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = faqData;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-50 px-6 py-20 dark:from-gray-900 dark:to-gray-800">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/30">
            <svg
              className="h-8 w-8 text-blue-600 dark:text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-gray-800 md:text-5xl dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Got questions? We've got answers! Find everything you need to know
            about our cleaning services.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-blue-100/50 dark:border-gray-700/50 dark:bg-gray-800/50 dark:hover:shadow-blue-900/20"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full p-6 text-left focus:ring-2 focus:ring-blue-500 focus:outline-none focus:ring-inset md:p-8"
                aria-expanded={openIndex === idx}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg dark:bg-blue-900/30">
                      {item.icon}
                    </div>
                    <h3 className="pr-4 text-lg font-semibold text-gray-800 md:text-xl dark:text-gray-100">
                      {item.q}
                    </h3>
                  </div>
                  <div
                    className={`flex-shrink-0 transform transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      className="h-6 w-6 text-blue-600 dark:text-blue-400"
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

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === idx
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 md:px-8 md:pb-8">
                  <div className="ml-14 border-l-2 border-blue-100 pt-2 pl-6 dark:border-blue-900/30">
                    <p className="leading-relaxed text-gray-600 dark:text-gray-300">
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
          <div className="rounded-2xl border border-gray-100 bg-white p-8 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/50">
            <h3 className="mb-4 text-2xl font-bold text-gray-800 dark:text-white">
              Still have questions?
            </h3>
            <p className="mx-auto mb-6 max-w-md text-gray-600 dark:text-gray-300">
              Our friendly support team is here to help you 24/7. Get in touch
              and we'll respond within minutes.
            </p>
            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                     <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200 flex items-center gap-2">
                        <svg
                           className="w-5 h-5"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                           />
                        </svg>
                        Live Chat
                     </button>
                     <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200 flex items-center gap-2">
                        <svg
                           className="w-5 h-5"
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
                        Email Support
                     </button>
                  </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
