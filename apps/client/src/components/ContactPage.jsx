import { useEffect } from "react";

import ContactUs from "./ContactUs";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function ContactPage() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      <div className="pt-20">
        <ContactUs />
      </div>
      <Footer />
    </div>
  );
}
