export default function Services() {
   const services = [
      {
         id: 1,
         title: 'Maid / Butler',
         description:
            '70% of people are less stressed when they are in a clean space and 75% are more productive. Hiring a house maid / butler allows you to keep your house clutter down and your mental health up.',
         responsibilities: [
            'Dusting the furniture',
            'Sweeping & mopping the floor',
            'Washing utensils',
            'Washing clothes in machine along with drying and folding',
            'Cooking meals',
            'Bathroom cleaning',
         ],
         icon: '🏠',
         color: 'from-blue-500 to-blue-600',
      },
      {
         id: 2,
         title: 'Baby Caregiver / Nanny',
         description:
            "It may sound strange that having a baby caregiver / nanny for your children can actually help you focus more on them, but it's true. A nanny can step in to take care of your children when you need something as simple as a bath or someone to watch the kids while you go to the grocery store.",
         responsibilities: [
            'Bathing the toddler',
            'Preparing food for the little one',
            'Playing with the baby',
            'Put baby to sleep',
            "Cleaning the baby's room",
            'Feeding',
            'Accompanying baby to the garden/school',
            'Washing the clothes and utensils of the baby',
         ],
         icon: '👶',
         color: 'from-pink-500 to-purple-500',
      },
      {
         id: 3,
         title: 'Elderly Caregiver',
         description:
            "Older adults may not admit they're struggling because they don't want to lose their independence. One of the primary benefits of Elderly Caregiver is that it helps older adults continue doing everyday tasks like walking, bathing, dressing and preparing meals. This way, they can live independently at home as long as possible.",
         responsibilities: [
            'Assisting the older adult in daily tasks',
            'Help with mobility',
            "Cleaning the older adult's room",
            'Washing clothes using machine',
            'Managing medications',
            'Diaper changing',
            'Help with personal hygiene and care, bathing / sponging',
            'Serving food/feeding',
         ],
         icon: '👴',
         color: 'from-green-500 to-teal-500',
      },
      {
         id: 4,
         title: 'Patient Caregiver',
         description:
            'Research shows that elderly adults recover faster, with fewer complications, at home than in a hospital. Patient caregivers are skilled and proficient in their work. It is such a big help and a mental relief for the family of the patient to know that someone responsible is there to dedicatedly take care of the person with health impairment.',
         responsibilities: [
            'Assisting the older adult in daily tasks',
            'Help with mobility',
            "Cleaning the older adult's room",
            'Washing clothes using machine',
            'Managing medications',
            'Diaper changing',
            'Help with personal hygiene and care, bathing / sponging',
            'Serving food/feeding',
         ],
         icon: '🏥',
         color: 'from-red-500 to-pink-500',
      },
      {
         id: 5,
         title: 'Japa Maids',
         description:
            'Japa maids are usually very experienced in taking care of newborn babies and mothers. Japa maids are very useful for families with no supporting hand or a senior to look after the new born baby and the mother. Newborn babies and mothers need special care, at least for initial 6-8 weeks and japa maids can be a great option.',
         responsibilities: [
            'Giving massage to baby',
            'Shower the baby',
            'Put the baby to sleep',
            'Washing baby clothes',
            'Making food for baby',
            'Feed the baby',
            'Changing baby diaper',
            'Massage of new moms',
            "Cleaning the baby's room",
            'Sterilisation of bottle',
            'Wrapping baby',
         ],
         icon: '🤱',
         color: 'from-purple-500 to-indigo-500',
      },
      {
         id: 6,
         title: 'Cook',
         description:
            'One of the best things about Hiring a Cook is, unlike eating out and purchasing unhealthy stuff one can easily prepare a healthy meal at home. Contrary to packaged foods and eating outside, a meal prepared at home is healthy as well as costs less. Hiring a cook makes life easier.',
         responsibilities: [
            'Meal planning',
            'Grocery shopping',
            'Preparing for special dietary needs (vegan, vegetarian, non-vegetarian, etc)',
            'Cooking of meals',
            'Properly storing food',
            'Correctly handling food',
            'Cleaning up and sanitizing',
            'Kitchen cleaning',
         ],
         icon: '👨‍🍳',
         color: 'from-orange-500 to-red-500',
      },
      {
         id: 7,
         title: 'Driver',
         description:
            'Hiring a professional driver, make you able to sit back and enjoy the trip with your near and dear ones without having to worry about driving the car, traffic and parking. Your driver will be taking care of everything. Well-trained drivers can make the road safe for everyone.',
         responsibilities: [
            'Driving clients daily to their desired destinations',
            'Safely driving the car',
            'Keeping the exterior and interior of the vehicle clean',
            'Using navigation apps to determine the best route',
            'Carrying out inspection and maintenance work',
            'Identifying mechanical issues that may impede the smooth working of the vehicle',
         ],
         icon: '🚗',
         color: 'from-gray-600 to-gray-700',
      },
   ]

   return (
      <div className="min-h-screen">
         {/* Hero Section */}
         <section className="px-10 py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Our Services
               </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
               Professional and reliable care services tailored to meet your
               family's needs. From housekeeping to specialized care, we've got
               you covered.
            </p>
         </section>

         {/* Services Grid */}
         <section className="px-10 py-12">
            <div className="max-w-6xl mx-auto">
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map((service) => (
                     <div
                        key={service.id}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                     >
                        {/* Service Header */}
                        <div className="bg-blue-600 p-4 text-white">
                           <div className="flex items-center gap-3">
                              <div className="text-3xl">{service.icon}</div>
                              <div>
                                 <h3 className="text-lg font-bold">
                                    {service.title}
                                 </h3>
                              </div>
                           </div>
                        </div>

                        {/* Service Content */}
                        <div className="p-4">
                           <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                              {service.description}
                           </p>

                           <div>
                              <h4 className="font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-2 text-sm">
                                 <svg
                                    className="w-4 h-4 text-blue-500"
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
                                 Key Responsibilities:
                              </h4>
                              <ul className="space-y-1">
                                 {service.responsibilities
                                    .slice(0, 4)
                                    .map((responsibility, index) => (
                                       <li
                                          key={index}
                                          className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-300"
                                       >
                                          <div className="w-1 h-1 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                                          <span>{responsibility}</span>
                                       </li>
                                    ))}
                              </ul>
                           </div>

                           {/* Book Now Button */}
                           {/* <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                              <button className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm">
                                 Book Now
                              </button>
                           </div> */}
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Why Choose Us Section */}
         <section className="px-10 py-16 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto text-center">
               <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-12">
                  Why Choose Our Services?
               </h2>

               <div className="grid md:grid-cols-3 gap-8">
                  <div className="p-6">
                     <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-8 h-8 text-blue-600"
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
                     <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        Verified Professionals
                     </h3>
                     <p className="text-gray-600 dark:text-gray-300">
                        All our staff are thoroughly vetted, trained, and
                        certified professionals with years of experience.
                     </p>
                  </div>

                  <div className="p-6">
                     <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-8 h-8 text-purple-600 dark:text-purple-400"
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
                     <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        24/7 Support
                     </h3>
                     <p className="text-gray-600 dark:text-gray-300">
                        Round-the-clock customer support to address any concerns
                        or emergency requirements.
                     </p>
                  </div>

                  <div className="p-6">
                     <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                           className="w-8 h-8 text-green-600 dark:text-green-400"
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
                     <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        Quality Guarantee
                     </h3>
                     <p className="text-gray-600 dark:text-gray-300">
                        We guarantee satisfaction with our services. Not happy?
                        We'll make it right.
                     </p>
                  </div>
               </div>
            </div>
         </section>
      </div>
   )
}
