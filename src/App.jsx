import React from "react";
import { AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";

// Component imports
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";

export default function App() {
  const location = useLocation();

  return (
    <>
      <SmoothScroll />
      <div className="bg-black min-h-screen font-sans">
        <>
          <Navbar />
          <ScrollToTop />
          <main>
            <AnimatePresence mode="wait">
              <div key={location.pathname}>
                <Outlet />
              </div>
            </AnimatePresence>
          </main>
          <Footer />
        </>
      </div>
    </>
  );
}
