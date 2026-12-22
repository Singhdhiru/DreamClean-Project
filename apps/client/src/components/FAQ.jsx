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
import { useId, useState } from "react";
import { Link } from "react-router-dom";

import { ArrowRight, Headset, Plus } from "lucide-react";

import { faqData } from "../data/servicesData.js";
import { cn } from "../lib/utils.js";

function FAQItem({ item, isOpen, onToggle }) {
  const baseId = useId();
  const buttonId = `${baseId}-question`;
  const panelId = `${baseId}-answer`;

  return (
    <div
      className={cn(
        "rounded-2xl bg-white ring-1 transition-shadow duration-300 dark:bg-gray-800",
        isOpen
          ? "shadow-[0_2px_4px_rgb(15_23_42/0.04),0_16px_32px_-18px_rgb(37_99_235/0.35)] ring-blue-200 dark:ring-blue-400/30"
          : "shadow-[0_1px_2px_rgb(15_23_42/0.04)] ring-slate-200/80 hover:ring-slate-300 dark:ring-white/10 dark:hover:ring-white/20"
      )}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-5 rounded-2xl px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 sm:px-6 sm:py-5"
        >
          <span
            className={cn(
              "text-base font-semibold tracking-tight text-pretty transition-colors sm:text-lg",
              isOpen
                ? "text-blue-700 dark:text-blue-300"
                : "text-slate-900 dark:text-white"
            )}
          >
            {item.q}
          </span>
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ease-out motion-reduce:transition-none",
              isOpen
                ? "rotate-45 bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-gray-300"
            )}
            aria-hidden="true"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </button>
      </h3>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="min-h-0 overflow-hidden"
          inert={!isOpen}
        >
          <p className="max-w-prose px-5 pb-5 text-[0.9375rem] leading-7 text-slate-600 sm:px-6 sm:pb-6 dark:text-gray-300">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  // First answer starts open so it is clear the questions expand.
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = faqData;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-white to-blue-50/70 px-4 py-20 selection:bg-blue-600 selection:text-white sm:px-6 sm:py-24 lg:px-8 dark:from-gray-900 dark:to-gray-900">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        {/* Header */}
        <div className="lg:col-span-5">
          <h2 className="text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl dark:text-white">
            Frequently Asked{" "}
            <span className="text-blue-600 dark:text-blue-400">Questions</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-slate-600 dark:text-gray-300">
            Got questions? We've got answers! Find everything you need to know
            about our cleaning services.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          {faqs.map((item, idx) => (
            <FAQItem
              key={item.q}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => toggleFAQ(idx)}
            />
          ))}
        </div>

        {/* Still have questions */}
        <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-[0_24px_48px_-24px_rgb(37_99_235/0.6)] sm:p-8 lg:col-span-5 lg:row-start-2 lg:self-start">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
            <Headset className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-2xl font-bold tracking-tight">
            Still have questions?
          </h3>
          <p className="mt-2 max-w-sm leading-relaxed text-blue-100">
            Our friendly support team is here to help you 24/7. Get in touch and
            we'll respond within minutes.
          </p>
          <Link
            to="/contact"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact us
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
