/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Home, 
  Compass, 
  ChefHat, 
  Layout, 
  Armchair, 
  Layers, 
  Zap, 
  ArrowRight 
} from "lucide-react";

export default function Services() {
  const serviceItems = [
    {
      id: 1,
      title: "End to End Interiors",
      icon: <Home className="w-8 h-8" />,
      description: "Bespoke turnkey solutions that transform empty shells into living masterpieces, handling every detail with absolute precision."
    },
    {
      id: 2,
      title: "Architectural Design",
      icon: <Compass className="w-8 h-8" />,
      description: "Precision-driven structural concepts that define modern living through innovative spatial planning and timeless aesthetics."
    },
    {
      id: 3,
      title: "Modular Kitchen",
      icon: <ChefHat className="w-8 h-8" />,
      description: "Where culinary art meets ergonomic engineering. Sleek, high-functioning kitchens designed for the refined contemporary home."
    },
    {
      id: 4,
      title: "Wardrobes",
      icon: <Layout className="w-8 h-8" />,
      description: "Sophisticated storage solutions tailored to your lifestyle, blending seamless beauty with maximum organizational efficiency."
    },
    {
      id: 5,
      title: "Furniture",
      icon: <Armchair className="w-8 h-8" />,
      description: "Custom-crafted pieces that anchor your space, combining artisanal craftsmanship with high-end designer sensibilities."
    },
    {
      id: 6,
      title: "False Ceiling",
      icon: <Layers className="w-8 h-8" />,
      description: "Sculptural ceiling designs integrating smart lighting and acoustics to add depth and drama to your interior volumes."
    },
    {
      id: 7,
      title: "MEP Solutions",
      icon: <Zap className="w-8 h-8" />,
      description: "Robust Mechanical, Electrical, and Plumbing engineering ensuring your luxury space functions as flawlessly as it looks."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Heading Section */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-6"
          >
            <div className="w-12 h-[1px] bg-brand-gold self-center" />
            <div className="mx-4 relative w-4 h-4 flex items-center justify-center">
              <div className="absolute w-4 h-[1px] bg-brand-gold rotate-[-45deg]"></div>
              <div className="absolute right-0 top-0 w-0 h-0 border-t-[2px] border-t-transparent border-b-[2px] border-b-transparent border-l-[4px] border-l-brand-gold rotate-[-45deg]"></div>
            </div>
            <div className="w-12 h-[1px] bg-brand-gold self-center" />
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl text-brand-navy font-display mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h2>

          <motion.p 
            className="text-lg text-brand-gold font-serif italic mb-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            "End-to-End Design Solutions with Sleek Aesthetics & Swift Execution 🏹"
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {serviceItems.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="group p-8 border border-brand-navy/5 bg-brand-cream/30 hover:bg-brand-navy transition-all duration-500 rounded-sm relative overflow-hidden"
            >
              {/* Card Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-10 transition-opacity">
                <div className="absolute w-24 h-[1px] bg-brand-gold rotate-[-45deg] top-4 -right-4"></div>
              </div>

              {/* Icon Area */}
              <div className="text-brand-gold mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-serif text-brand-navy group-hover:text-white mb-4 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-xs leading-relaxed text-brand-charcoal/60 group-hover:text-white/60 mb-8 transition-colors">
                {service.description}
              </p>

              {/* Learn More Button */}
              <div className="flex items-center gap-2 text-brand-gold text-[10px] uppercase tracking-[0.2em] font-black cursor-pointer overflow-hidden">
                <span className="translate-x-0 group-hover:translate-x-1 transition-transform">Learn More</span>
                <ArrowRight size={14} className="translate-x-[-20px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
              </div>

              {/* Hover Divider */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-gold group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
          
          {/* Contact Invitation Card */}
          <motion.div
            variants={itemVariants}
            className="p-8 bg-brand-navy flex flex-col justify-center items-center text-center border border-brand-gold/20"
          >
            <div className="relative w-12 h-12 mb-6">
               <div className="absolute w-12 h-[2px] bg-brand-gold rotate-[-45deg] animate-pulse"></div>
            </div>
            <h3 className="text-white font-serif text-xl mb-4">Ready to start?</h3>
            <p className="text-white/60 text-xs mb-8 uppercase tracking-widest font-black">Book Your Consultation</p>
            <button className="w-full py-4 bg-brand-gold text-brand-navy font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all">
              Contact Us Now
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Text */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-20 h-[1px] bg-brand-gold/30 mx-auto mb-6" />
          <p className="text-[10px] uppercase tracking-[0.5em] text-brand-navy/40 font-black">
            From concept to completion — we handle everything with precision and style.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
