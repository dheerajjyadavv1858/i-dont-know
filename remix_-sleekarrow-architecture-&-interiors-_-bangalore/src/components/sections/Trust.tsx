/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Award, 
  Settings, 
  Zap, 
  Gem, 
  Users, 
  Heart,
  Quote,
  Star,
  ArrowRight
} from "lucide-react";

const USPS = [
  {
    icon: <Award className="w-6 h-6" />,
    title: "15+ Years of Expertise",
    desc: "Led by Ar. Rashu Latta, bringing over a decade of high-end design mastery."
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "End-to-End Solutions",
    desc: "From initial architectural concepts to the final decor, we handle it all."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Sleek & Swift",
    desc: "Our hallmark: impeccable architectural precision with lightning-fast execution."
  },
  {
    icon: <Gem className="w-6 h-6" />,
    title: "Affordable Luxury",
    desc: "Premium quality materials and finishes delivered at competitive price points."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Elite Workmanship",
    desc: "Collaboration with top craftsmen using state-of-the-art precision tools."
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Client-Centric",
    desc: "Personalized designs that are a direct reflection of your unique lifestyle."
  }
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Bangalore",
    text: "Sleekarrow transformed our home beyond expectations. The attention to detail and timely execution is unmatched! Truly a luxury experience.",
    role: "Homeowner"
  },
  {
    name: "Rohan Kapoor",
    location: "Commercial Project",
    text: "From concept to completion, everything was seamless. Rashu and her team delivered pure luxury on schedule. Highly recommended for commercial fit-outs.",
    role: "CEO, Tech Hub"
  },
  {
    name: "Anjali Mehra",
    location: "Residential",
    text: "Best modular kitchen and wardrobe designs we've seen. Truly value for money with premium finish. The gold accents in the design are stunning.",
    role: "Interior Enthusiast"
  }
];

export default function Trust() {
  return (
    <section id="trust" className="py-24 bg-white overflow-hidden">
      {/* Part 1: Why Choose Us */}
      <div className="container mx-auto px-6 md:px-12 mb-32">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-6xl text-brand-navy font-display mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Sleekarrow?
          </motion.h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto mb-10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {USPS.map((usp, idx) => (
            <motion.div
              key={idx}
              className="group p-10 border border-brand-gold/10 bg-brand-cream/20 hover:bg-brand-navy transition-all duration-500 relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform">
                {usp.icon}
              </div>
              <h3 className="text-xl font-serif text-brand-navy group-hover:text-white mb-4 transition-colors">
                {usp.title}
              </h3>
              <p className="text-sm text-gray-500 group-hover:text-white/70 leading-relaxed transition-colors">
                {usp.desc}
              </p>
              
              {/* Gold Arrow Detail */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="relative w-6 h-6 flex items-center justify-center">
                  <div className="absolute w-6 h-[1px] bg-brand-gold rotate-[-45deg]"></div>
                  <div className="absolute right-0 top-0 w-0 h-0 border-t-[2px] border-t-transparent border-b-[2px] border-b-transparent border-l-[4px] border-l-brand-gold rotate-[-45deg]"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Part 2: Testimonials */}
      <div className="bg-brand-navy py-24 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
          <Quote size={300} className="text-white" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-4xl md:text-5xl text-white font-display mb-6">
                What Our Clients <span className="text-brand-gold italic font-serif">Say</span>
              </h2>
              <p className="text-white/60 text-xs uppercase tracking-[0.4em] font-black mb-8">
                The standard of excellence we deliver.
              </p>
              <button className="flex items-center gap-4 text-brand-gold text-[11px] uppercase tracking-widest font-black group">
                Join our happy clients 
                <div className="w-10 h-[1px] bg-brand-gold group-hover:w-16 transition-all" />
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white/5 backdrop-blur-md p-10 border-l-4 border-brand-gold flex flex-col justify-between"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                >
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="fill-brand-gold text-brand-gold" />
                      ))}
                    </div>
                    <p className="text-white/90 italic font-serif text-lg leading-relaxed mb-8">
                      "{t.text}"
                    </p>
                  </div>
                  <div>
                    <h4 className="text-brand-gold font-black text-xs uppercase tracking-widest">{t.name}</h4>
                    <p className="text-white/40 text-[10px] uppercase tracking-tighter">{t.location} • {t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Experience Summary CTA */}
      <div className="py-20 text-center bg-brand-cream">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-serif text-brand-navy mb-10">Ready to redefine your living space?</h3>
          <button className="px-16 py-6 bg-brand-gold text-brand-navy font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-brand-navy hover:text-white transition-all duration-500 transform hover:-translate-y-1">
            Start Your Journey 🏹
          </button>
        </motion.div>
      </div>
    </section>
  );
}
