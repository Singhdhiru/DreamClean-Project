import config from "../config/env.js";
import { servicesData } from "../data/servicesData.js";

export default function Services() {
  const services = servicesData;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="px-10 py-20 text-center">
        <h1 className="mb-6 text-5xl font-bold md:text-6xl">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Services
          </span>
        </h1>
        <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
          Professional and reliable care services tailored to meet your family's
          needs. From housekeeping to specialized care, we've got you covered.
        </p>
      </section>

      {/* Services Grid */}
      <section className="px-10 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="transform overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800"
              >
                {/* Service Header */}
                <div className="bg-blue-600 p-4 text-white">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{service.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold">{service.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-4">
                  <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {service.description}
                  </p>

                  <div>
                    <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white">
                      <svg
                        className="h-4 w-4 text-blue-500"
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
                            <div className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-blue-500"></div>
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
      <section className="bg-white px-10 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-12 text-4xl font-bold text-gray-800 dark:text-white">
            Why Choose Our Services?
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-8 w-8 text-blue-600"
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
              <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
                Verified Professionals
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                All our staff are thoroughly vetted, trained, and certified
                professionals with years of experience.
              </p>
            </div>

            <div className="p-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                <svg
                  className="h-8 w-8 text-purple-600 dark:text-purple-400"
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
              <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
                24/7 Support
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Round-the-clock customer support to address any concerns or
                emergency requirements.
              </p>
            </div>

            <div className="p-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                <svg
                  className="h-8 w-8 text-green-600 dark:text-green-400"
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
              <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
                Quality Guarantee
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We guarantee satisfaction with our services. Not happy? We'll
                make it right.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
