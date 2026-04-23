/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Portfolio from "./components/sections/Portfolio";
import Trust from "./components/sections/Trust";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 1000);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-brand-cream text-[#333333] font-sans flex flex-col relative selection:bg-brand-gold selection:text-brand-navy">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Trust />
        <Contact />
      </main>

      <Footer />

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
        {/* WhatsApp Button */}
        <motion.a
          href="https://wa.me/916364455881"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ y: -5 }}
        >
          <MessageCircle size={28} />
          <span className="absolute right-full mr-4 px-4 py-2 bg-white text-brand-navy text-[10px] font-black uppercase tracking-widest rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            WhatsApp Us
          </span>
        </motion.a>

        {/* Back to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              onClick={scrollToTop}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ y: -5 }}
              className="w-14 h-14 bg-brand-gold text-brand-navy rounded-full flex items-center justify-center shadow-2xl hover:bg-brand-navy hover:text-white transition-all duration-300 group"
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                 <div className="absolute w-[1px] h-6 bg-current shadow-[0_0_8px_rgba(0,0,0,0.2)]"></div>
                 <ChevronUp className="absolute top-0" size={16} />
              </div>
              <span className="absolute right-full mr-4 px-4 py-2 bg-white text-brand-navy text-[10px] font-black uppercase tracking-widest rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Scroll to Top
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
