/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BRAND } from "../../constants";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-cream overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Founder Photo */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            {/* Elegant Border/Frame */}
            <div className="relative z-10 p-4 border border-brand-gold/20 bg-white shadow-2xl">
              <div className="aspect-[4/5] overflow-hidden relative">
                {/* 
                  NOTE: User requested exact photo of Ar. Rashu Latta. 
                  Placeholder used below - replace with actual image asset.
                */}
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop" 
                  alt="Ar. Rashu Latta — Founder of Sleekarrow"
                  className="w-full h-full object-cover grayscale-[10%] hover:scale-105 transition-transform duration-700"
                />
                
                {/* Subtle Gold Corner Accent */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-brand-gold translate-x-1 -translate-y-1 z-20"></div>
              </div>
            </div>

            {/* Caption */}
            <div className="mt-8">
              <h3 className="text-xl font-serif text-brand-navy">{BRAND.founder}</h3>
              <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold mt-1">
                Architect & Interior Designer
              </p>
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-8 -right-8 bg-brand-navy p-8 text-white hidden md:block shadow-2xl z-20">
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-serif text-brand-gold">15+</span>
                  <span className="text-[8px] uppercase tracking-widest text-center whitespace-nowrap opacity-60">Years of<br/>Design Mastery</span>
               </div>
            </div>

            {/* Decorative Background Element */}
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-gold/5 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          {/* Right Side: Story Content */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* Header Area */}
            <div className="mb-12">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-[1.5px] bg-brand-gold"></div>
                  <span className="text-[11px] uppercase tracking-[0.5em] text-brand-gold font-black">Our Story</span>
               </div>
               
               <h2 className="text-4xl md:text-5xl lg:text-6xl text-brand-navy font-display leading-[1.1] mb-6">
                  Crafting spaces with <span className="italic font-serif text-brand-gold">passion</span> & precision.
               </h2>
               
               {/* Approach Text */}
               <div id="approach" className="scroll-mt-32">
                 <p className="text-lg font-serif italic text-brand-navy/80 border-l-2 border-brand-gold pl-6 py-2 mb-8 bg-brand-gold/5 italic">
                    "To get the best professionals together and provide them best workmanship tools so that great value is created for customers who get a better product at lesser price."
                 </p>
               </div>
            </div>

            {/* Main Story Text */}
            <div className="space-y-6 text-gray-600 leading-relaxed font-light">
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-brand-gold first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                Rashu, an Architect was surprised by the costs and hassles of Interior design when she moved to her new home. She then decided to solve this problem in an innovative way and <span className="text-brand-navy font-bold">Sleekarrow</span> was born.
              </p>
              
              <p>
                Her passion for art and design began early. Fascinated by objects, patterns, textures and colors, she knew at an early age that she would always continue in a creative direction only.
              </p>
              
              <p>
                Holding a Bachelors degree in architecture, Rashu began her professional career with architecture industry, developing knowledge of designing and execution of large scale residential, commercial and industrial projects and later switched her career to Interiors.
              </p>
            </div>

            {/* CTA and Signature */}
            <div className="mt-12 flex flex-col sm:flex-row items-center gap-8">
              <button className="group relative px-10 py-5 bg-brand-gold text-brand-navy font-black uppercase tracking-[0.2em] text-[10px] hover:bg-brand-navy hover:text-white transition-all duration-500 rounded-sm shadow-xl flex items-center gap-3">
                Know Our Journey <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex flex-col">
                <span className="font-serif italic text-2xl text-brand-navy opacity-80">Rashu Latta</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold">Founder & Lead Architect</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
