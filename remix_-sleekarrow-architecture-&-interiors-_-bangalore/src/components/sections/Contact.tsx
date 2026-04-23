/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Phone, Mail, MapPin, Instagram, Send } from "lucide-react";
import { BRAND } from "../../constants";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Heading Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="w-12 h-[1px] bg-brand-gold" />
            <span className="text-[11px] uppercase tracking-[0.5em] text-brand-gold font-black">Get In Touch</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-6xl text-brand-navy font-display max-w-2xl leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Let's Create Something <span className="italic font-serif text-brand-gold text-5xl md:text-7xl">Sleek</span> Together
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Side: Contact Form */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-6 bg-brand-cream/20 p-8 md:p-12 border border-brand-gold/10 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Arjun Sharma"
                    className="w-full bg-white border border-brand-gold/20 p-4 outline-none focus:border-brand-gold transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="arjun@example.com"
                    className="w-full bg-white border border-brand-gold/20 p-4 outline-none focus:border-brand-gold transition-colors text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000"
                    className="w-full bg-white border border-brand-gold/20 p-4 outline-none focus:border-brand-gold transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Service Interested In</label>
                  <select className="w-full bg-white border border-brand-gold/20 p-4 outline-none focus:border-brand-gold transition-colors text-sm appearance-none cursor-pointer">
                    <option>End to End Interiors</option>
                    <option>Architectural Design</option>
                    <option>Modular Kitchen</option>
                    <option>Wardrobes</option>
                    <option>False Ceiling</option>
                    <option>Others</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Your Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your dream project..."
                  className="w-full bg-white border border-brand-gold/20 p-4 outline-none focus:border-brand-gold transition-colors text-sm resize-none"
                ></textarea>
              </div>

              <button className="w-full md:w-auto px-12 py-5 bg-brand-gold text-brand-navy font-black uppercase tracking-[0.2em] text-[11px] shadow-xl hover:bg-brand-navy hover:text-white transition-all duration-500 flex items-center justify-center gap-3 group">
                Send Message <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          {/* Right Side: Contact Info */}
          <motion.div 
            className="lg:col-span-5 space-y-10"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Info Cards */}
            <div className="grid grid-cols-1 gap-6">
              <a href={`tel:${BRAND.contact.phone}`} className="group p-8 border border-brand-gold/10 hover:border-brand-gold transition-all duration-500 flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-navy flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-1">Call Us</p>
                  <p className="text-lg font-serif text-brand-navy">{BRAND.contact.phone}</p>
                </div>
              </a>

              <a href={`mailto:${BRAND.contact.email}`} className="group p-8 border border-brand-gold/10 hover:border-brand-gold transition-all duration-500 flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-navy flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-1">Email Us</p>
                  <p className="text-lg font-serif text-brand-navy">{BRAND.contact.email}</p>
                </div>
              </a>

              <div className="group p-8 border border-brand-gold/10 flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-navy flex items-center justify-center text-brand-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-1">Visit Us</p>
                  <p className="text-lg font-serif text-brand-navy">{BRAND.location}, Karnataka</p>
                </div>
              </div>
            </div>

            {/* Social & Aesthetic */}
            <div className="p-8 bg-brand-navy text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-serif mb-6">Follow Our Journey</h3>
                <a 
                  href="https://instagram.com/sleek_arrow8" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 text-brand-gold group"
                >
                  <div className="w-10 h-10 border border-brand-gold/30 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-navy transition-all">
                    <Instagram size={18} />
                  </div>
                  <span className="text-sm tracking-widest font-bold">@sleek_arrow8</span>
                </a>
              </div>
              
              {/* Background Arrow Detail */}
              <div className="absolute -bottom-4 -right-4 opacity-10">
                <div className="relative w-32 h-32">
                   <div className="absolute w-48 h-[2px] bg-brand-gold rotate-[-45deg] top-10 -right-10"></div>
                </div>
              </div>
            </div>

            <p className="text-[11px] italic font-serif text-gray-400 leading-relaxed">
              "We believe that every architectural project is a dialogue between legacy and modernity. At Sleekarrow, we speak the language of precision."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
