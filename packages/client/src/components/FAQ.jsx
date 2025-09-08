export default function FAQ() {
   const faqs = [
      {
         q: 'How do I book a service?',
         a: 'Click Book Now on the home section, choose your service, and select a schedule.',
      },
      {
         q: 'Are your maids verified?',
         a: 'Yes. All staff undergo background checks and training before onboarding.',
      },
      {
         q: 'What areas do you serve?',
         a: 'We currently serve all major areas in Mumbai and nearby pincodes.',
      },
      {
         q: 'What if I need to reschedule?',
         a: 'You can reschedule up to 24 hours before the appointment without any fees.',
      },
   ]

   return (
      <section className="px-10 py-16 bg-white dark:bg-gray-900">
         <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white text-center mb-8">
               FAQs
            </h2>
            <div className="divide-y divide-gray-200 dark:divide-gray-700 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800">
               {faqs.map((item, idx) => (
                  <details key={idx} className="group">
                     <summary className="list-none cursor-pointer select-none flex items-center justify-between gap-4 p-4 md:p-5 bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <span className="text-gray-800 dark:text-gray-200 font-medium">
                           {item.q}
                        </span>
                        <svg
                           className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform"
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
                     </summary>
                     <div className="p-4 md:p-5 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-900">
                        {item.a}
                     </div>
                  </details>
               ))}
            </div>
         </div>
      </section>
   )
}
