import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HardHat, Wind, CheckCircle } from 'lucide-react';

const SafetyPage = () => {
  return (
    <div className="bg-brand-dark min-h-screen text-white pt-32 pb-24 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_70%_30%,_rgba(204,0,0,0.05)_0%,_transparent_50%)] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-red-600"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 flex items-center gap-2">
              <ShieldCheck size={14} /> Zero Compromise
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-none uppercase mb-12">
            SAFETY <span className="text-red-600">STANDARDS.</span>
          </h1>
          
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-12">
              At KG Spray Foam & Construction Inc., safety is not a secondary objective—it is the foundation of our entire operation. Spray foam insulation involves powerful chemicals and complex application processes. We execute every project with absolute precision and uncompromising protective measures.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-brand-gray/30 p-8 border border-white/5 backdrop-blur-sm">
                <HardHat className="text-red-500 mb-6" size={32} />
                <h3 className="text-lg font-black uppercase tracking-widest text-white mb-4">Personal Protective Equipment</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  Our technicians are equipped with full-body protective suits and state-of-the-art supplied-air respirators (SARs) during all application phases to ensure zero exposure to particulates and vapors.
                </p>
              </div>
              
              <div className="bg-brand-gray/30 p-8 border border-white/5 backdrop-blur-sm">
                <Wind className="text-red-500 mb-6" size={32} />
                <h3 className="text-lg font-black uppercase tracking-widest text-white mb-4">Ventilation Protocol</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  We deploy industrial-grade ventilation systems to maintain negative pressure in the application zone, ensuring off-gassing is safely exhausted outside your property until full curing is achieved.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-6 border-b border-white/10 pb-4">Jobsite Requirements</h2>
            <ul className="space-y-4 text-slate-300 mb-12">
              <li className="flex items-start gap-4">
                <CheckCircle className="text-red-500 shrink-0 mt-1" size={18} />
                <span><strong>Occupant Vacancy:</strong> All unprotected individuals and pets must vacate the premises during application and for a mandatory 24-hour curing period following completion.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-red-500 shrink-0 mt-1" size={18} />
                <span><strong>Ignition Source Control:</strong> All pilot lights, heaters, and open flames must be extinguished, and electrical work suspended in the application area.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-red-500 shrink-0 mt-1" size={18} />
                <span><strong>Temperature Management:</strong> We continuously monitor ambient and substrate temperatures to ensure chemical reactions occur exactly as specified by the manufacturer.</span>
              </li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-6 border-b border-white/10 pb-4">Material Handling & Storage</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              All chemical components (A-side isocyanate and B-side resin) are transported and stored in climate-controlled rigs. We strictly adhere to manufacturer guidelines to prevent degradation, ensuring the final product is structurally sound, highly efficient, and chemically stable.
            </p>
            
            <p className="text-sm text-slate-500 italic mt-16">
              Last Updated: May 2024. For questions regarding our safety protocols or specific concerns about your upcoming project, please contact Kevin directly.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SafetyPage;
