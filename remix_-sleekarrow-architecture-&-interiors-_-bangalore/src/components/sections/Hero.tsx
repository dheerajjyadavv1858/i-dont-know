/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { BRAND } from "../../constants";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: y1 }}
      >
        <div className="absolute inset-0 bg-brand-navy/60 z-10 bg-gradient-to-b from-brand-navy/40 via-transparent to-brand-navy/80" />
        <motion.img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Architecture"
          className="w-full h-full object-cover grayscale-[15%] contrast-[110%]"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
      </motion.div>

      {/* Centered Content */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        {/* Gold Arrow Motif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-10 flex justify-center"
        >
          <img src={BRAND.logo} alt={BRAND.name} className="h-32 w-auto drop-shadow-[0_0_20px_rgba(212,175,119,0.3)] select-none pointer-events-none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-[115px] font-display text-white leading-[0.9] mb-6 tracking-tighter shadow-black/20 drop-shadow-2xl">
            Sleek Designs. <br />
            <span className="text-brand-gold italic font-serif">Swift Execution.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-6"
        >
          <p className="text-xl md:text-2xl text-brand-cream/90 font-serif italic max-w-2xl mx-auto leading-relaxed">
            "{BRAND.tagline}"
          </p>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-4 text-white/50 text-[11px] uppercase tracking-[0.5em] font-black">
              <span className="w-10 h-[1px] bg-white/20"></span>
              Architecture & Interiors | Bangalore
              <span className="w-10 h-[1px] bg-white/20"></span>
            </div>
            <p className="text-brand-gold text-xs uppercase tracking-[0.2em] font-bold">
              Led by {BRAND.founder} | 15+ Years of Excellence
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative w-full sm:w-auto px-12 py-5 bg-brand-navy/40 backdrop-blur-md border border-brand-gold/50 text-white font-black uppercase tracking-[0.2em] text-[11px] hover:bg-brand-navy hover:border-brand-gold transition-all duration-500 overflow-hidden shadow-2xl transform hover:-translate-y-1">
            Explore Our Work
          </button>
          <button className="w-full sm:w-auto px-12 py-5 bg-brand-gold text-brand-navy font-black uppercase tracking-[0.2em] text-[11px] hover:bg-white transition-all duration-500 shadow-2xl shadow-brand-gold/30 transform hover:-translate-y-1">
            Start Your Project
          </button>
        </motion.div>
      </div>

      {/* Side Decorative Numbers */}
      <div className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-32">
        <div className="relative">
          <span className="text-white/5 font-serif text-[180px] leading-none select-none">01</span>
          <div className="absolute top-1/2 -left-4 w-8 h-[1px] bg-brand-gold opacity-50"></div>
        </div>
      </div>
    </section>
  );
}
