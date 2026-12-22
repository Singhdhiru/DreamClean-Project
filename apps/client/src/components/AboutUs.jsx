import { useState } from "react";

import { Link } from "react-router-dom";

import ourStoryImg from "../assets/images/about/our-story.webp";
import ourTeamImg from "../assets/images/about/our-team.webp";
import { useEditedSection } from "../hooks/useSiteContent";
import BookNowModal from "./BookNowModal";
import { RichText } from "./legal/LegalText";

// Built-in "Our Story", shown until the admin saves an edited version. The
// admin panel starts editing from the server's copy of this text in
// apps/server/data/defaultSections.js, so keep the two in step.
const ORIGINAL_STORY = {
  heading: "Our Story",
  body: `Founded in 2020, Dream Cleaners began with a simple mission: to provide reliable, professional cleaning services that make a real difference in people's lives. What started as a small team of dedicated professionals has grown into Mumbai's most trusted name in home care services.

We understand that every home is unique, and every family has different needs. That's why we offer personalized solutions, from regular housekeeping to specialized care services, all delivered with the highest standards of professionalism and care.`,
  imageAlt: "Happy family relaxing in their clean living room",
};

export default function AboutUs() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  // Edited in the admin panel's "Our Story" section. Without its own photo,
  // the edited story keeps the original one.
  const story = useEditedSection("our-story") ?? ORIGINAL_STORY;
  const storyImage = story.image || ourStoryImg;
  const storyImageAlt =
    story.imageAlt || (story.image ? story.heading : ORIGINAL_STORY.imageAlt);

  // On the home page the contact form is a section below (#contact), so
  // scroll to it like the navbar does; elsewhere (e.g. /about) the link
  // goes to the /contact page.
  const handleContactClick = (e) => {
    const contactSection = document.getElementById("contact");
    if (!contactSection) return;
    e.preventDefault();
    window.history.pushState(null, "", "#contact");
    contactSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-purple-50 px-10 py-20 dark:from-gray-900 dark:to-gray-800">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-6 text-5xl font-bold md:text-6xl">
            <span className="text-blue-600 dark:text-blue-400">
              About Dream Cleaners
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-600 dark:text-gray-300">
            We're more than just a cleaning service. We're your trusted partner
            in creating comfortable, healthy, and beautiful living spaces for
            families across Mumbai.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-10 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
                {story.heading}
              </h2>
              <div className="space-y-6 text-lg leading-relaxed break-words text-gray-600 dark:text-gray-300">
                <RichText text={story.body} />
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 p-2">
                <img
                  src={storyImage}
                  alt={storyImageAlt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-96 w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gray-50 px-10 py-20 dark:bg-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-gray-800 dark:text-white">
              Our Mission & Values
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
              We're driven by core values that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 text-center shadow-lg dark:bg-gray-700">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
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
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white">
                Trust & Reliability
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We build lasting relationships based on trust, transparency, and
                consistent quality service delivery.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-lg dark:bg-gray-700">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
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
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white">
                Care & Compassion
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We treat every client like family, providing care with empathy,
                understanding, and genuine concern for their well-being.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-lg dark:bg-gray-700">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white">
                Excellence
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We strive for excellence in every task, continuously improving
                our services and exceeding expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-10 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <div className="rounded-2xl bg-gradient-to-br from-purple-400 to-blue-400 p-2">
                <img
                  src={ourTeamImg}
                  alt="Our trained housekeeping staff in uniform"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-96 w-full rounded-xl object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white">Our Team</h2>
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                Our team consists of highly trained, experienced professionals
                who are passionate about what they do. Each member undergoes
                rigorous training and background checks to ensure the highest
                standards of service and safety.
              </p>
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                We believe in continuous learning and development, regularly
                updating our team's skills and knowledge to provide the best
                possible service to our clients.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">100+</div>
                  <div className="text-gray-600 dark:text-gray-300">Trained Professionals</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">5+</div>
                  <div className="text-gray-600 dark:text-gray-300">Years of Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 px-10 py-20 dark:from-gray-900 dark:to-gray-800">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-12 text-4xl font-bold text-gray-800 dark:text-white">
            Why Families Choose Us
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-6">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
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
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white">
                Verified Staff
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                All our professionals are thoroughly vetted and background
                checked
              </p>
            </div>

            <div className="p-6">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                <svg
                  className="h-6 w-6 text-purple-600 dark:text-purple-400"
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
              <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white">
                24/7 Support
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Round-the-clock customer support for all your needs
              </p>
            </div>

            <div className="p-6">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                <svg
                  className="h-6 w-6 text-green-600 dark:text-green-400"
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
              <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white">
                Quality Guarantee
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                We guarantee satisfaction with all our services
              </p>
            </div>

            <div className="p-6">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900">
                <svg
                  className="h-6 w-6 text-orange-600 dark:text-orange-400"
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
              <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white">
                Fast Service
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Quick response times and efficient service delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 px-10 py-20">
        <div className="mx-auto max-w-4xl text-center text-white">
          <h2 className="mb-6 text-4xl font-bold">
            Ready to Experience the Difference?
          </h2>
          <p className="mb-8 text-xl opacity-90">
            Join thousands of satisfied families who trust Dream Cleaners with
            their home care needs.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setIsBookOpen(true)}
              className="rounded-lg bg-white px-8 py-4 font-semibold text-blue-600 transition-colors duration-200 hover:bg-gray-100"
            >
              Book a Service
            </button>
            <Link
              to="/contact"
              onClick={handleContactClick}
              className="rounded-lg border-2 border-white px-8 py-4 text-center font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-blue-600"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Same booking form as the hero's "Book Now" */}
      <BookNowModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
    </div>
  );
}
