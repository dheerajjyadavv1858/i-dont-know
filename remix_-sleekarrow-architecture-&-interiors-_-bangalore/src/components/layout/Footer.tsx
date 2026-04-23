/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BRAND } from "../../constants";
import { Instagram } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Our Approach", href: "#approach" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "End to End Interiors",
    "Architectural Design",
    "Modular Kitchen",
    "Wardrobes",
    "Furniture",
    "False Ceiling",
    "MEP Solutions"
  ];

  return (
    <footer className="bg-white border-t border-brand-gold/10 pt-20">
      <div className="container mx-auto px-6 md:px-12 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Logo & Tagline */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-3 group transition-transform hover:scale-105 w-fit">
              <img src={BRAND.logo} alt={BRAND.name} className="h-16 w-auto" />
            </a>
            <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed uppercase tracking-widest font-medium">
              {BRAND.tagline}
            </p>
            <div className="flex items-center gap-4">
               <a href="https://instagram.com/sleek_arrow8" className="w-8 h-8 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-navy hover:bg-brand-gold hover:text-white transition-all">
                  <Instagram size={14} />
               </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-gold">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-xs text-brand-navy/70 hover:text-brand-gold transition-colors font-medium">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-gold">Our Services</h4>
            <ul className="grid grid-cols-1 gap-3">
              {services.map(service => (
                <li key={service}>
                  <a href="#services" className="text-xs text-brand-navy/70 hover:text-brand-gold transition-colors font-medium">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-gold">The Studio</h4>
            <div className="space-y-4">
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Bangalore Center</span>
                 <span className="text-xs text-brand-navy mt-1">{BRAND.location}, India</span>
              </div>
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Inquiries</span>
                 <a href={`tel:${BRAND.contact.phone}`} className="text-xs text-brand-navy mt-1 hover:text-brand-gold transition-colors">{BRAND.contact.phone}</a>
                 <a href={`mailto:${BRAND.contact.email}`} className="text-xs text-brand-navy mt-0.5 hover:text-brand-gold transition-colors lowercase">{BRAND.contact.email}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] uppercase tracking-[0.2em] text-brand-navy/40 font-bold text-center md:text-left">
            © 2026 {BRAND.name}. All Rights Reserved.
          </p>
          
          <div className="flex items-center gap-4">
             <div className="w-10 h-[1px] bg-brand-gold opacity-20"></div>
             <p className="text-[9px] uppercase tracking-[0.3em] text-brand-navy/60 font-black">
               Designed with passion in Bangalore 🏹
             </p>
             <div className="w-10 h-[1px] bg-brand-gold opacity-20"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
