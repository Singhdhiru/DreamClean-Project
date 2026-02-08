import { useState } from "react";
import { Link } from "react-router-dom";

import config from "../config/env.js";
import { LOCALITIES } from "../config/location.js";
import AboutUs from "./AboutUs";
import BookNowModal from "./BookNowModal";
import ChatWidget from "./ChatWidget";
import ContactUs from "./ContactUs";
import FAQ from "./FAQ";
import Navbar from "./Navbar";
import Services from "./Services";

export default function HeroSection() {
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="flex min-h-[90vh] flex-col items-center justify-between gap-8 bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-12 sm:min-h-screen sm:gap-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:flex-row lg:gap-16 lg:px-10 xl:px-12 dark:from-gray-900 dark:to-gray-800"
      >
        {/* Left Content */}
        <div className="w-full max-w-2xl flex-1 space-y-6 sm:space-y-8 lg:max-w-none">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              {config.company.tagline}{" "}
              <span className="relative">
                <span className="absolute bottom-0 left-0 -z-10 h-2 w-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 sm:h-3"></span>
              </span>{" "}
              in{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {config.company.location}
              </span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg md:text-xl dark:text-gray-300">
              {config.company.description}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
            {/* <button 
                     onClick={() => setIsBookOpen(true)}
                     className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 transform text-base sm:text-lg"
                  >
                     Book Now
                  </button> */}
            <button
              onClick={() => setIsBookOpen(true)}
              className="transform rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:ring-4 hover:shadow-blue-500/50 hover:ring-blue-300/30 sm:px-8 sm:py-4 sm:text-lg"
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
              className="inline-block transform rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 text-center text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl sm:px-8 sm:py-4 sm:text-lg"
            >
              Job as Maid
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col items-start gap-3 pt-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 sm:h-3 sm:w-3"></div>
              <span className="text-xs text-gray-600 sm:text-sm dark:text-gray-300">
                Verified Workers
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-500 sm:h-3 sm:w-3"></div>
              <span className="text-xs text-gray-600 sm:text-sm dark:text-gray-300">
                24/7 Support
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-purple-500 sm:h-3 sm:w-3"></div>
              <span className="text-xs text-gray-600 sm:text-sm dark:text-gray-300">
                Instant Booking
              </span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto w-full max-w-lg flex-1 lg:max-w-none">
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute -top-2 -right-2 h-48 w-48 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-20 blur-xl sm:-top-4 sm:-right-4 sm:h-72 sm:w-72"></div>
            <div className="absolute -bottom-2 -left-2 h-32 w-32 rounded-full bg-gradient-to-tr from-purple-400 to-blue-400 opacity-20 blur-xl sm:-bottom-4 sm:-left-4 sm:h-48 sm:w-48"></div>

            {/* Main image container */}
            <div className="border-gradient-to-r relative transform overflow-hidden rounded-xl border-2 from-blue-500 to-purple-500 shadow-2xl transition-transform duration-300 hover:scale-105 sm:rounded-2xl sm:border-4">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Professional Maid Service"
                className="h-auto w-full object-cover"
              />
              {/* Overlay with service highlights */}
              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-6">
                <div className="text-white">
                  <h3 className="mb-1 text-base font-semibold sm:mb-2 sm:text-lg">
                    Professional Housekeeping
                  </h3>
                  <p className="text-xs opacity-90 sm:text-sm">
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
        <section className="border-t border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-12 sm:px-6 sm:py-16 md:px-8 lg:px-10 xl:px-12 dark:border-gray-700 dark:from-gray-900 dark:to-gray-800">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center sm:mb-12">
              <h2 className="mb-3 text-2xl font-bold text-gray-800 sm:mb-4 sm:text-3xl md:text-4xl dark:text-white">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {config.company.name}
                </span>
                ?
              </h2>
              <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg md:text-xl dark:text-gray-300">
                Discover what makes us the most trusted maid agency in
                {config.company.location}
              </p>
            </div>

            <div className="mb-8 grid gap-6 sm:mb-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="rounded-2xl bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
                  <svg
                    className="h-8 w-8 text-white"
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
                <h3 className="mb-4 text-center text-xl font-semibold text-gray-800 dark:text-white">
                  Verified & Trained Staff
                </h3>
                <p className="text-center leading-relaxed text-gray-600 dark:text-gray-300">
                  All our maids undergo thorough background checks and
                  professional training to ensure the highest quality service.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="rounded-2xl bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-500">
                  <svg
                    className="h-8 w-8 text-white"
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
                <h3 className="mb-4 text-center text-xl font-semibold text-gray-800 dark:text-white">
                  24/7 Support
                </h3>
                <p className="text-center leading-relaxed text-gray-600 dark:text-gray-300">
                  Round-the-clock customer support to address any concerns or
                  special requests you may have.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="rounded-2xl bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
                  <svg
                    className="h-8 w-8 text-white"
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
                <h3 className="mb-4 text-center text-xl font-semibold text-gray-800 dark:text-white">
                  Flexible Scheduling
                </h3>
                <p className="text-center leading-relaxed text-gray-600 dark:text-gray-300">
                  Choose from daily, weekly, or monthly cleaning schedules that
                  fit your lifestyle and preferences.
                </p>
              </div>
            </div>

            {/* Process Section */}
            <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8 dark:bg-gray-800">
              <h3 className="mb-6 text-center text-2xl font-bold text-gray-800 sm:mb-8 sm:text-3xl dark:text-white">
                How It{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Works
                </span>
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                    1
                  </div>
                  <h4 className="mb-2 font-semibold text-gray-800 dark:text-white">
                    Book Online
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Choose your service and schedule
                  </p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                    2
                  </div>
                  <h4 className="mb-2 font-semibold text-gray-800 dark:text-white">
                    Get Matched
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    We'll assign the perfect maid
                  </p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                    3
                  </div>
                  <h4 className="mb-2 font-semibold text-gray-800 dark:text-white">
                    Service Day
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Professional cleaning service
                  </p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                    4
                  </div>
                  <h4 className="mb-2 font-semibold text-gray-800 dark:text-white">
                    Rate & Review
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Share your experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="flex flex-col justify-around bg-white px-4 py-12 text-center shadow-lg sm:flex-row sm:px-6 sm:py-16 md:px-8 lg:px-10 xl:px-12 dark:bg-gray-800">
        <div className="group mb-6 transition-transform duration-300 hover:scale-105 sm:mb-0">
          <h2 className="mb-2 text-3xl font-bold sm:text-4xl">
            2,100
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              +
            </span>
          </h2>
          <p className="text-sm font-medium text-gray-600 sm:text-base dark:text-gray-300">
            Certified Workers
          </p>
        </div>
        <div className="group mb-6 transition-transform duration-300 hover:scale-105 sm:mb-0">
          <h2 className="mb-2 text-3xl font-bold sm:text-4xl">
            1,500
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              +
            </span>
          </h2>
          <p className="text-sm font-medium text-gray-600 sm:text-base dark:text-gray-300">
            Happy Customers
          </p>
        </div>
        <div className="group mb-6 transition-transform duration-300 hover:scale-105 sm:mb-0">
          <h2 className="mb-2 text-3xl font-bold sm:text-4xl">
            {LOCALITIES.length}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              +
            </span>
          </h2>
          <p className="text-sm font-medium text-gray-600 sm:text-base dark:text-gray-300">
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
      <BookNowModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />

      {/* Live Chat Widget */}
      <ChatWidget />
    </div>
  );
}
