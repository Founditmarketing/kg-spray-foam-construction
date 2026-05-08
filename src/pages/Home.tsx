import React from 'react';
import { 
  ShieldCheck, 
  Hammer, 
  Paintbrush, 
  CheckCircle, 
  Phone, 
  Mail, 
  ChevronRight, 
  Map as MapIcon,
  ArrowRight,
  Thermometer,
  Droplets,
  Globe
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';

const ServiceCardTheme = ({ title, description, path, imageSrc, accentColor = 'bg-red-600' }: { title: string, description: string, path: string, imageSrc: string, accentColor?: string }) => (
  <Link to={path} className="relative overflow-hidden bg-brand-gray/50 p-8 border border-white/5 group hover:border-red-500/50 transition-all duration-500 block backdrop-blur-sm">
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0">
      <img src={imageSrc} alt={title} className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-brand-dark/60"></div>
    </div>
    <div className="relative z-10">
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        style={{ originX: 0 }}
        className={`w-12 h-1 ${accentColor} mb-6 group-hover:w-full transition-all duration-700`}
      ></motion.div>
      <h3 className="font-display font-black text-lg uppercase tracking-tight mb-3 text-white transition-colors duration-500 drop-shadow-md">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed font-medium mb-6 group-hover:text-slate-300 transition-colors duration-500 drop-shadow-md">{description}</p>
      <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 group-hover:translate-x-2 transition-transform duration-300">
        EXPLORE SERVICE <ArrowRight size={14} />
      </div>
    </div>
  </Link>
);

const HomePage = () => {
  const aboutRef = React.useRef(null);
  const [mapQuery, setMapQuery] = React.useState("1410 Lick St, Moravia, NY 13118");
  const [mapZoom, setMapZoom] = React.useState("13");
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`;
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });
  const aboutImageY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <>
      <main className="flex flex-col">
        {/* Simple Cinematic Hero Section */}
        <section className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0 bg-brand-dark">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover scale-105 opacity-60"
            >
              <source src="/videos/hero-spray-foam.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
            <div className="absolute inset-0 bg-brand-dark/40"></div>
          </div>

          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    style={{ originX: 0 }}
                    className="h-px w-12 bg-red-600 truncate"
                  />
                  <motion.span 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500"
                  >
                    Cayuga • Cortland • Tompkins • Onondaga
                  </motion.span>
                </div>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black leading-[0.9] tracking-tighter text-white uppercase mb-12">
                  WE SEAL <br/> <span className="text-red-600 stroke-text">THE GAP.</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl mb-12 font-medium opacity-80">
                  Precision spray foam and structural installs for the modern New York home. 
                  <span className="text-white font-bold ml-2 underline underline-offset-8 decoration-red-600">No shortcuts. No leaks.</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="#contact" className="group relative bg-red-600 text-white px-12 py-6 text-xs font-black uppercase tracking-[0.3em] overflow-hidden">
                    <span className="relative z-10">Get Your Estate Estimate</span>
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="absolute inset-0 flex items-center justify-center text-brand-dark font-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">Get Your Estimate</span>
                  </a>
                  <a href="tel:3155150939" className="border-2 border-white/20 text-white px-12 py-6 text-xs font-black uppercase tracking-[0.3em] hover:bg-white hover:text-brand-dark transition-all duration-300 text-center">
                    Call Now
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-12 left-12 hidden lg:flex flex-col gap-2">
            <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] rotate-180 [writing-mode:vertical-lr]">PRECISION</div>
            <motion.div 
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 1, duration: 1, ease: "easeOut" }}
              style={{ originY: 0 }}
              className="h-24 w-px bg-white/10 mx-auto"
            />
          </div>
        </section>

        {/* Parallax Reveal Wrapper for Services -> About */}
        <div className="grid grid-cols-1 grid-rows-1 w-full relative z-20">
          
          {/* About Section Layer (Stuck Behind) */}
          <div className="col-start-1 row-start-1 w-full relative z-10 pointer-events-none">
            <section id="about" className="sticky top-0 h-screen bg-brand-gray overflow-hidden flex flex-col pointer-events-auto">
              <div className="flex flex-col lg:flex-row h-full">
                <div className="lg:w-1/2 px-8 md:px-16 lg:px-24 pt-24 md:pt-32 pb-32 md:pb-48 flex flex-col justify-start relative h-full">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(204,0,0,0.05)_0%,_transparent_50%)]"></div>
                  <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-10 relative z-10 flex items-center gap-4">
                    <motion.div 
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      viewport={{ once: true }}
                      style={{ originX: 0 }}
                      className="h-px w-8 bg-red-500 truncate"
                    /> 
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      The KG Promise
                    </motion.span>
                  </h2>
                  <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-[0.9] mb-12 uppercase text-white relative z-10 transition-all hover:text-red-500 duration-500">
                    Performance <br/> Over <br/> <span className="italic">Process.</span>
                  </h3>
                  <div className="space-y-8 max-w-xl relative z-10">
                    <p className="text-lg text-slate-400 font-medium leading-relaxed">
                      KG Spray Foam and Construction Inc. is a premier owner-operated contractor dedicated to precision installs across Central New York. Led by Kevin Gulliver, we operate on the belief that if a structure is worth building, it’s worth insulating right.
                    </p>
                    <p className="text-lg text-slate-400 font-medium leading-relaxed">
                      At KG, our reputation is built on doing the job right the first time. Every client benefits from our "no shortcuts" policy and unmatched professional craftsmanship.
                    </p>
                    <div className="pt-8 flex items-center gap-4 group cursor-pointer">
                      <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-red-500 transition-colors">
                        <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Our Story</span>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 relative h-full overflow-hidden" ref={aboutRef}>
                  <motion.img 
                    style={{ y: aboutImageY }}
                    src="/spray%20foam%202.jpg" 
                    alt="KG Spray Foam Installation"
                    className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 contrast-125 scale-[1.3] hover:grayscale-[0.1] hover:brightness-90 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-brand-dark/20 pointer-events-none"></div>
                  <div className="absolute bottom-12 right-12 text-right pointer-events-none">
                    <span className="text-[12rem] font-display font-black text-red-600/20 leading-none select-none">NY</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Services Section Layer (Slides Over About) */}
          <div className="col-start-1 row-start-1 w-full relative z-20 pointer-events-none">
            {/* Cinematic Grid Section */}
            <section id="services" className="py-32 bg-brand-dark relative z-20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-auto">
              <div className="container mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-12 gap-12 items-end mb-24">
                  <div className="lg:col-span-8">
                    <motion.h2 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-6"
                    >
                      Capabilities
                    </motion.h2>
                    <h3 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-none uppercase transition-all hover:text-red-500 duration-500">
                      Superior Protection
                    </h3>
                  </div>
                  <div className="lg:col-span-4">
                    <motion.p 
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      viewport={{ once: false, amount: 0.2 }}
                      className="text-slate-400 font-medium leading-relaxed mb-6"
                    >
                      If it's worth building, it's worth insulating right. We don't cut corners. We seal them.
                    </motion.p>
                    <motion.div 
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      viewport={{ once: true }}
                      style={{ originX: 0 }}
                      className="h-px w-full bg-white/10 truncate"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <ServiceCardTheme 
                    title="SPRAY FOAM" 
                    description="Closed and open cell systems designed to eliminate air infiltration for life."
                    path="/services/spray-foam"
                    imageSrc="/spray%20foam.png"
                    accentColor="bg-red-600"
                  />
                  <ServiceCardTheme 
                    title="INSULATION" 
                    description="Update existing properties to modern efficiency standards with expert sealing."
                    path="/services/insulation"
                    imageSrc="/insulation.png"
                  />
                  <ServiceCardTheme 
                    title="REMODEL" 
                    description="Structural remodeling that transforms spaces while improving thermal comfort."
                    path="/services/remodel"
                    imageSrc="/remodel.png"
                  />
                  <ServiceCardTheme 
                    title="NEW CONSTRUCTION" 
                    description="Modern framing and structural solutions focused on energy-first principles."
                    path="/services/new-build"
                    imageSrc="/new%20construction.png"
                  />
                </div>
              </div>
            </section>
            
            {/* Transparent spacer to allow scrolling past Services to see About */}
            <div className="h-[150vh] w-full pointer-events-none bg-transparent"></div>
          </div>
        </div>

        {/* Contact - Themed Minimal */}
        <section id="contact" className="py-32 bg-brand-dark relative z-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div>
                <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-8 items-center flex gap-4">
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    style={{ originX: 0 }}
                    className="h-px w-8 bg-red-500 truncate"
                  /> 
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    Direct Access
                  </motion.span>
                </h2>
                <h3 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter leading-none uppercase mb-12">
                  Contact <span className="text-red-600">us</span>
                </h3>
                <p className="text-xl text-slate-400 font-medium leading-relaxed mb-16 max-w-md">
                  Submit your details and we will reach out. Precise quotes, no hidden fees.
                </p>
                
                <div className="h-[250px] md:h-[350px] w-full relative grayscale brightness-75 contrast-125 hover:grayscale-0 hover:brightness-100 hover:contrast-100 transition-all duration-700 border border-white/5 overflow-hidden shadow-2xl mt-8">
                  <iframe 
                    src={mapUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="KG Construction Location"
                  />
                  <div className="absolute top-4 right-4 bg-brand-dark/90 backdrop-blur-md p-4 border border-white/10 max-w-[200px] z-10 shadow-2xl">
                    <div 
                      className="flex items-center gap-2 mb-3 cursor-pointer group"
                      onClick={() => { setMapQuery('Central New York'); setMapZoom('8'); }}
                    >
                      <Globe className="text-red-500 group-hover:rotate-180 transition-transform duration-700" size={14} />
                      <span className="text-[9px] font-black uppercase tracking-widest text-white group-hover:text-red-500 transition-colors">Service Area</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Cayuga', 'Cortland', 'Tompkins', 'Onondaga'].map(county => (
                        <button 
                          key={county}
                          onClick={() => { setMapQuery(`${county} County, NY`); setMapZoom('10'); }}
                          className="text-[9px] text-slate-400 font-bold uppercase tracking-widest hover:text-white hover:bg-red-600/20 px-2 py-1 transition-colors border border-transparent hover:border-red-500/30"
                        >
                          {county}
                        </button>
                      ))}
                      <button 
                        onClick={() => { setMapQuery('1410 Lick St, Moravia, NY 13118'); setMapZoom('13'); }}
                        className="text-[9px] text-red-500 font-bold uppercase tracking-widest hover:text-white px-2 py-1 transition-colors w-full text-left mt-1 border border-transparent hover:border-red-500/30 hover:bg-red-600/20"
                      >
                        Return to HQ
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-gray p-8 md:p-16 border border-white/5 relative shadow-2xl backdrop-blur-xl">
                <form className="grid gap-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Identity</label>
                      <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white placeholder:text-white/10" placeholder="FULL NAME" />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Communication</label>
                      <input type="tel" className="w-full bg-transparent border-b border-white/20 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white placeholder:text-white/10" placeholder="PHONE" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Service Path</label>
                    <select className="w-full bg-transparent border-b border-white/20 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white appearance-none cursor-pointer">
                      <option className="bg-brand-gray">SPRAY FOAM INSULATION</option>
                      <option className="bg-brand-gray">NEW HOME CONSTRUCTION</option>
                      <option className="bg-brand-gray">REMODELING PROJECT</option>
                      <option className="bg-brand-gray">COMMERCIAL INSULATION</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Brief Outline</label>
                    <textarea rows={3} className="w-full bg-transparent border-b border-white/20 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white resize-none placeholder:text-white/10" placeholder="TELL US ABOUT THE PROJECT..." />
                  </div>
                  <button type="submit" className="w-full bg-red-600 text-white py-8 text-xs font-black uppercase tracking-[0.4em] hover:bg-white hover:text-brand-dark transition-all duration-500 mt-8">
                    DISPATCH REQUEST
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default HomePage;
