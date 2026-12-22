/**
 * Services Data Configuration
 *
 * This file contains all the services data that can be configured
 * through environment variables or updated centrally.
 */
import babyCareImg from "../assets/images/services/baby-care.webp";
import cookImg from "../assets/images/services/cook.webp";
import driverImg from "../assets/images/services/driver.webp";
import elderlyCareImg from "../assets/images/services/elderly-care.webp";
import japaMaidImg from "../assets/images/services/japa-maid.webp";
import maidImg from "../assets/images/services/maid.webp";
import patientCareImg from "../assets/images/services/patient-care.webp";
import config from "../config/env.js";

// Service photos are free Pexels stock images (800x600, 4:3).
// Replace them with the client's own photos when available.

// Services data - can be moved to environment variables if needed
// category: "home" (household help) or "care" (care at home); used to
// group the cards in the Services section. icon: name of the card's icon
// (see SERVICE_ICONS in components/Services.jsx).
export const servicesData = [
  {
    id: 1,
    icon: "house",
    category: "home",
    title: "Maid / Butler",
    description:
      "70% of people are less stressed when they are in a clean space and 75% are more productive. Hiring a house maid / butler allows you to keep your house clutter down and your mental health up.",
    responsibilities: [
      "Dusting the furniture",
      "Sweeping & mopping the floor",
      "Washing utensils",
      "Washing clothes in machine along with drying and folding",
      "Cooking meals",
      "Bathroom cleaning",
    ],
    image: maidImg,
    imageAlt: "House maid mopping the living room floor",
    tagline: "Spotless homes, every single day",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    icon: "baby",
    category: "care",
    title: "Baby Caregiver / Nanny",
    description:
      "It may sound strange that having a baby caregiver / nanny for your children can actually help you focus more on them, but it's true. A nanny can step in to take care of your children when you need something as simple as a bath or someone to watch the kids while you go to the grocery store.",
    responsibilities: [
      "Bathing the toddler",
      "Preparing food for the little one",
      "Playing with the baby",
      "Put baby to sleep",
      "Cleaning the baby's room",
      "Feeding",
      "Accompanying baby to the garden/school",
      "Washing the clothes and utensils of the baby",
    ],
    image: babyCareImg,
    imageAlt: "Nanny holding a baby in her arms",
    tagline: "Loving, attentive care for your little ones",
    color: "from-pink-500 to-purple-500",
  },
  {
    id: 3,
    icon: "heart-handshake",
    category: "care",
    title: "Elderly Caregiver",
    description:
      "Older adults may not admit they're struggling because they don't want to lose their independence. One of the primary benefits of Elderly Caregiver is that it helps older adults continue doing everyday tasks like walking, bathing, dressing and preparing meals. This way, they can live independently at home as long as possible.",
    responsibilities: [
      "Assisting the older adult in daily tasks",
      "Help with mobility",
      "Cleaning the older adult's room",
      "Washing clothes using machine",
      "Managing medications",
      "Diaper changing",
      "Help with personal hygiene and care, bathing / sponging",
      "Serving food/feeding",
    ],
    image: elderlyCareImg,
    imageAlt: "Caregiver holding the hands of an elderly woman",
    tagline: "Compassionate support for your loved ones",
    color: "from-green-500 to-teal-500",
  },
  {
    id: 4,
    icon: "stethoscope",
    category: "care",
    title: "Patient Caregiver",
    description:
      "Research shows that elderly adults recover faster, with fewer complications, at home than in a hospital. Patient caregivers are skilled and proficient in their work. It is such a big help and a mental relief for the family of the patient to know that someone responsible is there to dedicatedly take care of the person with health impairment.",
    responsibilities: [
      "Assisting the older adult in daily tasks",
      "Help with mobility",
      "Cleaning the older adult's room",
      "Washing clothes using machine",
      "Managing medications",
      "Diaper changing",
      "Help with personal hygiene and care, bathing / sponging",
      "Serving food/feeding",
    ],
    image: patientCareImg,
    imageAlt: "Patient caregiver attending to a bedridden patient",
    tagline: "Trained caregivers for recovery at home",
    color: "from-red-500 to-pink-500",
  },
  {
    id: 5,
    icon: "hand-heart",
    category: "care",
    title: "Japa Maids",
    description:
      "Japa maids are usually very experienced in taking care of newborn babies and mothers. Japa maids are very useful for families with no supporting hand or a senior to look after the new born baby and the mother. Newborn babies and mothers need special care, at least for initial 6-8 weeks and japa maids can be a great option.",
    responsibilities: [
      "Giving massage to baby",
      "Shower the baby",
      "Put the baby to sleep",
      "Washing baby clothes",
      "Making food for baby",
      "Feed the baby",
      "Changing baby diaper",
      "Massage of new moms",
      "Cleaning the baby's room",
      "Sterilisation of bottle",
      "Wrapping baby",
    ],
    image: japaMaidImg,
    imageAlt: "Newborn baby sleeping in caring arms",
    tagline: "Expert care for newborns and new mothers",
    color: "from-purple-500 to-indigo-500",
  },
  {
    id: 6,
    icon: "chef-hat",
    category: "home",
    title: "Cook",
    description:
      "One of the best things about Hiring a Cook is, unlike eating out and purchasing unhealthy stuff one can easily prepare a healthy meal at home. Contrary to packaged foods and eating outside, a meal prepared at home is healthy as well as costs less. Hiring a cook makes life easier.",
    responsibilities: [
      "Meal planning",
      "Grocery shopping",
      "Preparing for special dietary needs (vegan, vegetarian, non-vegetarian, etc)",
      "Cooking of meals",
      "Properly storing food",
      "Correctly handling food",
      "Cleaning up and sanitizing",
      "Kitchen cleaning",
    ],
    image: cookImg,
    imageAlt: "Cook preparing a home-cooked meal in the kitchen",
    tagline: "Healthy, home-cooked meals your way",
    color: "from-orange-500 to-red-500",
  },
  {
    id: 7,
    icon: "car-front",
    category: "home",
    title: "Driver",
    description:
      "Hiring a professional driver, make you able to sit back and enjoy the trip with your near and dear ones without having to worry about driving the car, traffic and parking. Your driver will be taking care of everything. Well-trained drivers can make the road safe for everyone.",
    responsibilities: [
      "Driving clients daily to their desired destinations",
      "Safely driving the car",
      "Keeping the exterior and interior of the vehicle clean",
      "Using navigation apps to determine the best route",
      "Carrying out inspection and maintenance work",
      "Identifying mechanical issues that may impede the smooth working of the vehicle",
    ],
    image: driverImg,
    imageAlt: "Chauffeur opening the car door for a passenger",
    tagline: "Safe, reliable drivers for every journey",
    color: "from-gray-600 to-gray-700",
  },
];

// FAQ data
export const faqData = [
  {
    q: "How do I book a service?",
    a: 'Booking is simple and quick! Click the "Book Now" button on our homepage, select your desired service (house cleaning, deep cleaning, or maintenance), choose your preferred date and time slot, and confirm your booking. You\'ll receive an instant confirmation via SMS and email with all the details.',
    icon: "📅",
  },
  {
    q: "Are your maids verified and trained?",
    a: "Absolutely! Every team member undergoes a comprehensive 3-step verification process including background checks, identity verification, and reference checks. They also complete our specialized training program covering cleaning techniques, safety protocols, and customer service standards before their first assignment.",
    icon: "✅",
  },
  {
    q: "What areas do you serve?",
    a: `We proudly serve all major areas across ${config.company.location} including South ${config.company.location}, Central ${config.company.location}, Western Suburbs, Eastern Suburbs, and nearby areas. We also cover pincodes within a 25km radius. Check our service area map for specific locations.`,
    icon: "📍",
  },
  {
    q: "What if I need to reschedule or cancel?",
    a: "We understand plans change! You can reschedule or cancel your appointment up to 24 hours before the scheduled time without any charges. For same-day changes, a small convenience fee may apply. Use our mobile app or call our support team for instant modifications.",
    icon: "🔄",
  },
  {
    q: "What cleaning supplies do you use?",
    a: "We use only eco-friendly, non-toxic cleaning products that are safe for your family and pets. Our supplies are included in the service cost. If you have specific product preferences or allergies, just let us know during booking and we'll accommodate your needs.",
    icon: "🧽",
  },
  {
    q: "How much does the service cost?",
    a: "Our pricing is transparent and competitive, starting from ₹299 for basic cleaning. Costs vary based on home size, service type, and frequency. Regular customers enjoy up to 20% discounts. Get an instant quote on our website by entering your requirements.",
    icon: "💰",
  },
  {
    q: "What if I'm not satisfied with the service?",
    a: "Your satisfaction is our priority! We offer a 100% satisfaction guarantee. If you're not completely happy with our service, we'll return within 24 hours to make it right at no extra cost. You can also rate and review each service through our app.",
    icon: "⭐",
  },
  {
    q: "Do I need to be home during the service?",
    a: "While we recommend being present for the first service, it's not mandatory for regular cleanings. Many customers provide access instructions for our trusted team. We'll send you before and after photos, and you can track progress through our real-time updates.",
    icon: "🏠",
  },
];

export default { servicesData, faqData };
