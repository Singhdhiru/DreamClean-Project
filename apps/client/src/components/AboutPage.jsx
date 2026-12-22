import { useEffect } from "react";

import AboutUs from "./AboutUs";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function AboutPage() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      <div className="pt-20">
        <AboutUs />
      </div>
      <Footer />
    </div>
  );
}

//* hii
