import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';

const ContactInfoCard = ({ icon: Icon, title, content, subContent }: { icon: any, title: string, content: string, subContent?: string }) => (
  <div className="bg-brand-gray/30 p-8 border border-white/5 backdrop-blur-sm group hover:border-red-500/30 transition-all duration-500">
    <div className="w-12 h-12 bg-red-600/10 flex items-center justify-center text-red-500 mb-6 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
      <Icon size={20} />
    </div>
    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 mb-4">{title}</h3>
    <div className="text-lg md:text-xl font-display font-black text-white uppercase tracking-tight break-all md:break-words">{content}</div>
    {subContent && <div className="text-sm text-slate-500 font-medium mt-2">{subContent}</div>}
  </div>
);

const ContactPage = () => {
  const [mapQuery, setMapQuery] = useState("1410 Lick St, Moravia, NY 13118");
  const [mapZoom, setMapZoom] = useState("13");
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-brand-dark min-h-screen text-white pt-24">
      {/* Main Content Split */}
      <section className="flex flex-col lg:flex-row">
        {/* Left: Interactive Form */}
        <div className="lg:w-1/2 p-8 md:p-16 lg:p-20 xl:p-24 border-r border-white/5 bg-brand-gray/10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-2xl mx-auto lg:mx-0"
          >
            <div className="mb-12 md:mb-20">
              <div className="flex items-center gap-4 mb-8">
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ originX: 0 }}
                  className="h-px w-8 bg-red-600 truncate"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500">Free Estimates</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-[0.9] uppercase">
                SECURE YOUR <br/> <span className="text-red-600">QUOTATION.</span>
              </h1>
            </div>

            <form className="grid gap-12" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-white/10 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white placeholder:text-white/10" 
                    placeholder="ENTER NAME" 
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-b border-white/10 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white placeholder:text-white/10" 
                    placeholder="(000) 000-0000" 
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white placeholder:text-white/10" 
                  placeholder="EMAIL@EXAMPLE.COM" 
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Required Service</label>
                <select className="w-full bg-transparent border-b border-white/10 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white appearance-none cursor-pointer uppercase tracking-widest text-xs">
                  <option className="bg-brand-gray text-white">Spray Foam Insulation</option>
                  <option className="bg-brand-gray text-white">New Build Construction</option>
                  <option className="bg-brand-gray text-white">Structural Remodel</option>
                  <option className="bg-brand-gray text-white">Retrofit Upgrades</option>
                  <option className="bg-brand-gray text-white">Commercial Project</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Project Location</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white placeholder:text-white/10" 
                  placeholder="STREET, CITY, ZIP" 
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Project Outline</label>
                <textarea 
                  rows={4} 
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-red-500 focus:outline-none transition-colors font-bold text-white resize-none placeholder:text-white/10" 
                  placeholder="DESCRIBE THE SCOPE OF WORK..." 
                />
              </div>

              <button type="submit" className="group relative w-full bg-red-600 text-white py-8 text-xs font-black uppercase tracking-[0.5em] overflow-hidden transition-all duration-500">
                <span className="relative z-10 flex items-center justify-center gap-4">
                  Request Official Quote <Send size={16} />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="absolute inset-0 flex items-center justify-center text-brand-dark font-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">Secure Estimate</span>
              </button>
            </form>
          </motion.div>
        </div>

        {/* Right: Contact Info & Map */}
        <div className="lg:w-1/2 flex flex-col bg-brand-dark">
          <div className="grid sm:grid-cols-2 p-8 md:p-16 lg:p-20 gap-4 md:gap-6 lg:gap-8 bg-brand-dark/50">
            <ContactInfoCard 
              icon={Phone}
              title="Call Kevin"
              content="(315) 237-1759"
              subContent="Direct project line"
            />
            <ContactInfoCard 
              icon={Mail}
              title="Email Inquiry"
              content="GULLIVERKEVIN04@GMAIL.COM"
              subContent="24-hour response time"
            />
            <ContactInfoCard 
              icon={MapPin}
              title="HQ Address"
              content="1410 Lick St"
              subContent="Moravia, NY 13118"
            />
            <ContactInfoCard 
              icon={Clock}
              title="Operating Hours"
              content="MON - SAT"
              subContent="7:00 AM - 6:00 PM"
            />
          </div>

          <div className="flex-1 min-h-[450px] lg:min-h-0 relative grayscale brightness-75 contrast-125 hover:grayscale-0 hover:brightness-100 hover:contrast-100 transition-all duration-700 border-t lg:border-t-0 lg:border-l border-white/5">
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
            <div className="absolute top-8 right-8 bg-brand-dark/90 backdrop-blur-md p-6 border border-white/10 max-w-[280px] z-10 shadow-2xl">
              <div 
                className="flex items-center gap-3 mb-4 cursor-pointer group"
                onClick={() => { setMapQuery('Central New York'); setMapZoom('8'); }}
              >
                <Globe className="text-red-500 group-hover:rotate-180 transition-transform duration-700" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-white group-hover:text-red-500 transition-colors">Service Area</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Cayuga', 'Cortland', 'Tompkins', 'Onondaga'].map(county => (
                  <button 
                    key={county}
                    onClick={() => { setMapQuery(`${county} County, NY`); setMapZoom('10'); }}
                    className="text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-white hover:bg-red-600/20 px-3 py-1.5 transition-colors border border-transparent hover:border-red-500/30"
                  >
                    {county}
                  </button>
                ))}
                <button 
                  onClick={() => { setMapQuery('1410 Lick St, Moravia, NY 13118'); setMapZoom('13'); }}
                  className="text-[10px] text-red-500 font-bold uppercase tracking-widest hover:text-white px-3 py-1.5 transition-colors w-full text-left mt-2 border border-transparent hover:border-red-500/30 hover:bg-red-600/20"
                >
                  Return to HQ
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer Minimal Patch (Since we don't show the main footer) */}
      <div className="bg-brand-dark py-12 px-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col">
          <span className="text-sm font-display font-black text-white uppercase">KG SPRAY FOAM <span className="text-red-500">&</span> CONSTRUCTION</span>
          <span className="text-[8px] font-black tracking-widest text-slate-600 uppercase">Licensed and Insured • Central New York</span>
        </div>
        <div className="flex gap-8">
          <a href="https://www.facebook.com/people/KG-Spray-Foam-and-Construction-Inc/61588278316073/" target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-colors">Facebook</a>
          <a href="tel:3152371759" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-colors">Contact</a>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
