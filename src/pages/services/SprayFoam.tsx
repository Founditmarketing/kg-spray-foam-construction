import React from 'react';
import { ShieldCheck, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const SprayFoam = () => {
  return (
    <div className="min-h-screen pt-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/#services" className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-red-500 transition-colors mb-16">
              <ArrowLeft size={14} /> Back to Capabilities
            </Link>
            
            <div className="flex items-center gap-4 mb-8">
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ originX: 0 }}
                className="h-px w-8 bg-red-600 truncate"
              />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500">Thermal Barrier Specialist</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-[0.9] uppercase mb-12">
              SPRAY FOAM <br/> <span className="text-red-600">ENVELOPE.</span>
            </h1>
            
            <p className="text-xl text-slate-400 font-medium leading-relaxed mb-16 max-w-xl">
              Superior thermal barriers that lock in comfort and lock out wasted energy. We utilize premium high-density foams to eliminate air infiltration for the life of the structure.
            </p>

            <div className="grid gap-4">
              {[
                { t: 'High-Density Sealing', d: 'Eliminate air leaks that traditional insulation misses.' },
                { t: 'Moisture Control', d: 'Prevent condensation and mold growth within the wall cavity.' },
                { t: 'Structural Rigidity', d: 'Closed-cell foam adds significant racking strength to your walls.' }
              ].map((item, i) => (
                <div key={i} className="group bg-brand-gray/50 border border-white/5 p-8 hover:border-red-500/50 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <CheckCircle className="text-red-600" size={18} />
                    <h3 className="text-sm font-black uppercase tracking-widest text-white">{item.t}</h3>
                  </div>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed pl-8">{item.d}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative h-[80vh]"
          >
            <div className="absolute inset-0 bg-red-600/10 blur-[120px] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2669&auto=format&fit=crop" 
              alt="Spray Foam Detail" 
              className="w-full h-full object-cover grayscale brightness-50 contrast-125 border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-12 right-12 text-[10px] font-black text-white/20 uppercase tracking-[1em] [writing-mode:vertical-lr]">EFFICIENCY 40%</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SprayFoam;
