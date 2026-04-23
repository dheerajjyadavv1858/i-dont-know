/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ArrowRight, Plus, X, MapPin, Calendar, Layout, Box, Star, PlayCircle } from "lucide-react";

// Types
interface Highlight {
  label: string;
  value: string;
}

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  location?: string;
  fullDescription?: string;
  highlights?: Highlight[];
  testimonial?: string;
  gallery?: string[];
  hasVideo?: boolean;
}

const CATEGORIES = [
  "All",
  "Residential",
  "Commercial",
  "Modular Kitchens",
  "Wardrobes",
  "False Ceilings"
];

const PROJECTS = [
  {
    id: 1,
    title: "The Emerald Villa",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
    description: "Luxury water feature integration with gold leaf accents.",
    location: "Bangalore",
    hasVideo: true,
    fullDescription: "A sprawling luxury villa designed with a core focus on nature-inspired elements. The highlight is a programmable indoor water feature with real gold leaf detailing on the backing panels, creating a mesmerizing shimmering effect under ambient lighting.",
    highlights: [
      { label: "Area", value: "4,500 sq.ft" },
      { label: "Duration", value: "8 Months" },
      { label: "Design Style", value: "Modern Luxury" },
      { label: "Materials", value: "Italian Marble, Gold Leaf, Teak" },
      { label: "Special Feature", value: "Indoor Water Cascade" }
    ],
    testimonial: "Sleekarrow transformed our dream home into a reality. The water feature is a conversation starter for every guest!",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6199f7e009?q=80&w=1000"
    ]
  },
  {
    id: 2,
    title: "Oakwood Modular Space",
    category: "Modular Kitchens",
    image: "https://images.unsplash.com/photo-1556911223-e250e3388f91?q=80&w=2000&auto=format&fit=crop",
    description: "High-gloss cabinetry with integrated smart appliances.",
    location: "Bangalore",
    fullDescription: "This kitchen project redefines modular efficiency. Featuring high-gloss handle-less cabinetry and integrated smart lighting that syncs with your routine, it's a perfect blend of German engineering and Indian cooking habits.",
    highlights: [
      { label: "Area", value: "350 sq.ft" },
      { label: "Duration", value: "45 Days" },
      { label: "Design Style", value: "Scandinavian Minimalist" },
      { label: "Materials", value: "Marine Plywood, Acrylic Finish" },
      { label: "Special Feature", value: "Smart Lighting Control" }
    ],
    testimonial: "Cooking is now an absolute joy. The space planning is incredibly intuitive.",
    gallery: [
      "https://images.unsplash.com/photo-1556911223-e250e3388f91?q=80&w=1000",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1000",
      "https://images.unsplash.com/photo-1556912177-3e19069d651c?q=80&w=1000",
      "https://images.unsplash.com/photo-1556909172-54070a291dc0?q=80&w=1000"
    ]
  },
  {
    id: 3,
    title: "Project Zenith",
    category: "False Ceilings",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop",
    description: "Multi-layered wooden framework with cove lighting.",
    location: "Bangalore",
    fullDescription: "An architectural false ceiling project that doubles as lighting sculpture. Using precision-cut CNC wood panels and multi-layered Gyp-board, we created a sense of height and luxury in a standard ceiling space.",
    highlights: [
      { label: "Area", value: "1,200 sq.ft" },
      { label: "Duration", value: "3 Weeks" },
      { label: "Design Style", value: "Contemporary Zen" },
      { label: "Materials", value: "Saint Gobain Gypsum, Veneer" },
      { label: "Special Feature", value: "Hidden HVAC Vents" }
    ],
    testimonial: "The ceiling design gave our office a completely new identity without a full renovation.",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000",
      "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?q=80&w=1000"
    ]
  },
  {
    id: 5,
    title: "Crystal Wardrobes",
    category: "Wardrobes",
    image: "https://images.unsplash.com/photo-1616486341353-c5833211e993?q=80&w=2000&auto=format&fit=crop",
    description: "Glass partition sliding doors with profile lighting.",
    location: "Bangalore",
    fullDescription: "A master suite storage solution combining transparency with organization. Fluted glass doors framed in anodized gold profiles create a semi-private look that feels light and airy.",
    highlights: [
      { label: "Area", value: "220 sq.ft" },
      { label: "Duration", value: "4 Weeks" },
      { label: "Design Style", value: "Technical Luxury" },
      { label: "Materials", value: "Fluted Glass, Aluminum, MDF" },
      { label: "Special Feature", value: "Motion Sensor Drawers" }
    ],
    testimonial: "The detail in the wardrobe interiors is what truly justifies the 'Sleek' in Sleekarrow.",
    gallery: [
      "https://images.unsplash.com/photo-1616486341353-c5833211e993?q=80&w=1000",
      "https://images.unsplash.com/photo-1595428774751-68997c669da7?q=80&w=1000",
      "https://images.unsplash.com/photo-1558976825-6b1b03a03719?q=80&w=1000"
    ]
  }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedProject]);

  const filteredProjects = PROJECTS.filter(project => 
    activeCategory === "All" ? true : project.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 bg-brand-cream overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Area */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-12 h-[1px] bg-brand-gold self-center opacity-40" />
              <div className="mx-4 relative w-4 h-4 flex items-center justify-center">
                <div className="absolute w-4 h-[1px] bg-brand-gold rotate-[-45deg]"></div>
                <div className="absolute right-0 top-0 w-0 h-0 border-t-[2px] border-t-transparent border-b-[2px] border-b-transparent border-l-[4px] border-l-brand-gold rotate-[-45deg]"></div>
              </div>
              <div className="w-12 h-[1px] bg-brand-gold self-center opacity-40" />
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-7xl text-brand-navy font-display mb-6">
              Our Portfolio
            </h2>
            
            <p className="text-brand-gold font-serif italic text-lg md:text-xl">
              "Sleek Designs. Swift Execution. 🏹 Transforming Spaces Across Bangalore"
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.5em] text-brand-navy/60 font-black">
              61+ Projects Delivered | Bangalore
            </p>
          </motion.div>
        </div>

        {/* Filter Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 px-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-[10px] uppercase tracking-widest font-black rounded-full transition-all duration-300 border ${
                activeCategory === cat 
                  ? "bg-brand-navy text-white border-brand-navy" 
                   : "bg-white text-brand-navy border-brand-gold/20 hover:border-brand-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-[4/5] overflow-hidden bg-brand-navy shadow-2xl cursor-pointer"
              >
                {/* Project Image */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-40"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-brand-gold text-[10px] uppercase tracking-[0.3em] font-black mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-3xl text-white font-serif mb-2">{project.title}</h3>
                  <p className="text-white/60 text-xs font-light mb-8 max-w-xs">{project.description}</p>
                  
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-3 text-brand-gold text-[10px] uppercase tracking-widest font-black transition-all hover:gap-5">
                      View Project <ArrowRight size={14} />
                    </button>
                    <div className="w-10 h-10 border border-brand-gold/40 flex items-center justify-center rounded-full text-brand-gold">
                       <Plus size={16} />
                    </div>
                  </div>
                </div>

                {/* Corner Accent Overlay */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-end">
                   <div className="w-12 h-12 relative">
                      <div className="absolute w-12 h-[1px] bg-brand-gold rotate-[-45deg]"></div>
                      <div className="absolute right-0 top-0 w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[6px] border-l-brand-gold rotate-[-45deg]"></div>
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <div className="mt-20 text-center">
          <motion.button 
            className="px-12 py-5 bg-brand-navy text-brand-gold font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:bg-brand-gold hover:text-brand-navy transition-all duration-500 transform hover:-translate-y-1 active:translate-y-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            View All Projects
          </motion.button>
        </div>
      </div>

      {/* Modal / Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [mainImage, setMainImage] = useState(project.image);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-brand-navy/95 backdrop-blur-xl"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-7xl h-full max-h-[90vh] bg-white overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 bg-brand-navy text-brand-gold hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 rounded-sm"
        >
          <X size={24} />
        </button>

        {/* Left: Gallery */}
        <div className="lg:w-3/5 h-[40vh] lg:h-full bg-brand-navy overflow-hidden flex flex-col">
          <div className="relative flex-1 group">
            <img 
              src={mainImage} 
              alt={project.title}
              className="w-full h-full object-cover opacity-90 transition-all duration-700"
            />
            {project.hasVideo && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="flex flex-col items-center gap-2 text-white">
                        <PlayCircle size={64} className="text-brand-gold" />
                        <span className="text-[10px] font-black uppercase tracking-widest bg-black/40 px-4 py-1">Play Tour</span>
                    </button>
                </div>
            )}
          </div>
          
          {/* Thumbnails */}
          {project.gallery && (
            <div className="p-4 bg-brand-navy border-t border-white/10 flex gap-4 overflow-x-auto no-scrollbar">
              {project.gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`relative flex-shrink-0 w-24 h-24 border-2 transition-all duration-300 overflow-hidden ${
                    mainImage === img ? "border-brand-gold" : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details */}
        <div className="lg:w-2/5 h-full overflow-y-auto bg-brand-cream lg:bg-white p-8 md:p-12">
          <div className="flex items-center gap-2 text-brand-gold mb-4">
             <div className="w-8 h-[1px] bg-brand-gold opacity-40" />
             <span className="text-[10px] uppercase tracking-[0.4em] font-black">{project.category}</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-display text-brand-navy mb-4 leading-tight">
            {project.title}
          </h2>

          <div className="flex items-center gap-2 text-brand-navy/60 text-xs font-semibold mb-8">
            <MapPin size={12} className="text-brand-gold" />
            <span className="uppercase tracking-widest">{project.location || "Bangalore"}</span>
          </div>

          <div className="mb-10">
            <h3 className="text-[10px] uppercase tracking-widest font-black text-brand-navy mb-4 opacity-40">The Narrative</h3>
            <p className="text-brand-navy/80 font-serif text-lg leading-relaxed italic">
              "{project.fullDescription || project.description}"
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-12">
            {project.highlights?.map((h, i) => (
              <div key={i}>
                <div className="flex items-center gap-2 mb-1">
                  <div className="relative w-3 h-3 flex items-center justify-center">
                    <div className="absolute w-3 h-[1px] bg-brand-gold rotate-[-45deg]"></div>
                    <div className="absolute right-0 top-0 w-0 h-0 border-t-[1.5px] border-t-transparent border-b-[1.5px] border-b-transparent border-l-[3px] border-l-brand-gold rotate-[-45deg]"></div>
                  </div>
                  <p className="text-[9px] uppercase tracking-widest font-black text-brand-navy/40">{h.label}</p>
                </div>
                <p className="text-sm font-semibold text-brand-navy">{h.value}</p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          {project.testimonial && (
            <div className="p-6 bg-brand-navy text-white mb-12 relative overflow-hidden group">
              <Star className="absolute -top-4 -right-4 w-24 h-24 text-white/5 rotate-12" />
              <div className="relative z-10">
                  <div className="flex gap-1 text-brand-gold mb-3">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                  </div>
                  <p className="text-xs font-serif italic text-white/80 leading-relaxed mb-4">
                    "{project.testimonial}"
                  </p>
                  <p className="text-[9px] font-black uppercase tracking-widest text-brand-gold">— Professional Client Review</p>
              </div>
            </div>
          )}

          {/* Similar Projects Preview */}
          <div className="mb-12">
             <h3 className="text-[10px] uppercase tracking-widest font-black text-brand-navy mb-6 opacity-40">Similar Projects</h3>
             <div className="flex gap-4">
                {PROJECTS.filter(p => p.id !== project.id).slice(0, 2).map(p => (
                    <div key={p.id} className="flex-1 group cursor-pointer">
                        <div className="aspect-video bg-gray-200 overflow-hidden mb-2">
                             <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-brand-navy/60 group-hover:text-brand-navy transition-colors">{p.title}</p>
                    </div>
                ))}
             </div>
          </div>

          {/* Action Button */}
          <button className="w-full py-5 bg-brand-gold text-brand-navy font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl hover:bg-brand-navy hover:text-white transition-all duration-500 transform hover:-translate-y-1">
            Enquire About Similar Project
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
