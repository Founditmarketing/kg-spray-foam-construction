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
  Droplets
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const ServiceCardTheme = ({ title, description, path, accentColor = 'bg-red-600' }: { title: string, description: string, path: string, accentColor?: string }) => (
  <Link to={path} className="bg-brand-gray/50 p-8 border border-white/5 group hover:border-red-500/50 transition-all duration-500 block hover:bg-brand-gray/80 backdrop-blur-sm">
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      style={{ originX: 0 }}
      className={`w-12 h-1 ${accentColor} mb-6 group-hover:w-full transition-all duration-700`}
    ></motion.div>
    <h3 className="font-display font-black text-lg uppercase tracking-tight mb-3 text-white">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed font-medium mb-6">{description}</p>
    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 group-hover:translate-x-2 transition-transform duration-300">
      EXPLORE SERVICE <ArrowRight size={14} />
    </div>
  </Link>
);

const HomePage = () => {
  return (
    <>
      <main className="flex flex-col">
        {/* Simple Cinematic Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2670&auto=format&fit=crop" 
              alt="Cinematic Construction" 
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
            />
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
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500">
                    Cayuga • Cortland • Tompkins • Onondaga
                  </span>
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
                  <a href="#services" className="border-2 border-white/20 text-white px-12 py-6 text-xs font-black uppercase tracking-[0.3em] hover:bg-white hover:text-brand-dark transition-all duration-300">
                    View Portfolio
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

        {/* Cinematic Grid Section */}
        <section id="services" className="py-32 bg-brand-dark relative">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-12 gap-12 items-end mb-24">
              <div className="lg:col-span-8">
                <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-6">Capabilities</h2>
                <h3 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-none uppercase">
                  Superior Protection
                </h3>
              </div>
              <div className="lg:col-span-4">
                <p className="text-slate-400 font-medium leading-relaxed mb-6">
                  We specialize in high-performance envelopes. Every spray, every frame is an investment in your home's longevity.
                </p>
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
                title="Spray Foam" 
                description="Closed and open cell systems designed to eliminate air infiltration for life."
                path="/services/spray-foam"
                accentColor="bg-red-600"
              />
              <ServiceCardTheme 
                title="New Build" 
                description="Modern framing and structural solutions focused on energy-first principles."
                path="/services/new-build"
              />
              <ServiceCardTheme 
                title="Retrofit" 
                description="Update existing properties to modern efficiency standards with expert sealing."
                path="/services/insulation"
              />
              <ServiceCardTheme 
                title="Modernization" 
                description="Structural remodeling that transforms spaces while improving thermal comfort."
                path="/services/remodel"
              />
            </div>
          </div>
        </section>

        {/* Philosophy with Split Layout */}
        <section id="about" className="py-0 bg-brand-gray overflow-hidden">
          <div className="flex flex-col lg:flex-row min-h-[80vh]">
            <div className="lg:w-1/2 p-12 md:p-24 flex flex-col justify-center relative">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(204,0,0,0.05)_0%,_transparent_50%)]"></div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-10 relative z-10 flex items-center gap-4">
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                  style={{ originX: 0 }}
                  className="h-px w-8 bg-red-500 truncate"
                /> The KG Promise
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
            <div className="lg:w-1/2 relative min-h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=2678&auto=format&fit=crop" 
                alt="Precision Construction"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-dark/20"></div>
              <div className="absolute bottom-12 right-12 text-right">
                <span className="text-[12rem] font-display font-black text-red-600/20 leading-none select-none">NY</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact - Themed Minimal */}
        <section id="contact" className="py-32 bg-brand-dark">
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
                  /> Direct Access
                </h2>
                <h3 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter leading-none uppercase mb-12">
                  START YOUR <br/> <span className="text-red-600">ENVELOPE.</span>
                </h3>
                <p className="text-xl text-slate-400 font-medium leading-relaxed mb-16 max-w-md">
                  Submit your details and Kevin will personally reach out. Precise quotes, no hidden fees.
                </p>
                
                <div className="grid gap-12">
                  <div className="group cursor-pointer">
                    <div className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-4">Direct Line</div>
                    <a href="tel:3155150939" className="text-3xl font-display font-black text-white group-hover:text-red-500 transition-colors uppercase">(315) 515-0939</a>
                  </div>
                  <div className="group cursor-pointer">
                    <div className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-4">Email Inquiry</div>
                    <a href="mailto:gulliverkevin04@gmail.com" className="text-3xl font-display font-black text-white group-hover:text-red-500 transition-colors uppercase break-all">GULLIVERKEVIN04@GMAIL.COM</a>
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
