import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Users, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const ValueProp = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-brand-gray/30 border border-white/5 p-10 backdrop-blur-sm group hover:border-red-500/30 transition-all duration-500">
    <div className="w-12 h-12 bg-red-600/10 flex items-center justify-center text-red-500 mb-8 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-display font-black text-white uppercase tracking-tight mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-medium">{description}</p>
  </div>
);

const AboutPage = () => {
  return (
    <div className="bg-brand-dark min-h-screen text-white pt-24">
      {/* Cinematic Hero */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop" 
            alt="Craftsmanship" 
            className="w-full h-full object-cover grayscale brightness-[0.2] contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ originX: 0 }}
                className="h-px w-12 bg-red-600 truncate"
              />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500">The KG Standard</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black leading-[0.9] tracking-tighter text-white uppercase mb-12">
              UNCOMPROMISING <br/> <span className="text-red-600">PERFORMANCE.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl font-medium leading-relaxed">
              We started with a simple belief: Every building deserves a perfect seal. 
              Today, that belief drives every stud we frame and every ounce of foam we spray.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div>
                <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-6">Our DNA</h2>
                <h3 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-[0.9]">
                  Owner-Operated <br/> <span className="text-white/20">Quality Controlled.</span>
                </h3>
              </div>
              <p className="text-lg text-slate-400 leading-relaxed font-medium">
                KG Spray Foam and Construction Inc. isn't a massive corporate entity where the lead contractor never sees the job site. We are led by Kevin Gulliver, who ensures that the "no shortcuts" policy isn't just a slogan—it's the operational reality of every project.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-display font-black text-red-600 mb-2">40%</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Avg. Energy Savings</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-black text-red-600 mb-2">100%</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Owner Oversight</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border border-red-600/20 translate-x-8 translate-y-8"></div>
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2670&auto=format&fit=crop" 
                alt="Construction Site" 
                className="relative z-10 w-full h-[600px] object-cover grayscale brightness-50 contrast-125 transition-all hover:grayscale-0 duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-32 bg-brand-gray/20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 mb-8">The Pillars</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter uppercase mb-8">
              How We Build <br/> <span className="italic text-red-600">Differently.</span>
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueProp 
              icon={ShieldCheck}
              title="Integrity"
              description="If we find a gap, we seal it. Even if it's behind a wall where no one will ever see it."
            />
            <ValueProp 
              icon={Zap}
              title="Efficiency"
              description="Heat stays in. Dust stays out. We design for thermal perfection and zero loss."
            />
            <ValueProp 
              icon={Target}
              title="Precision"
              description="Our spray patterns and structural framing are executed with millimetric accuracy."
            />
            <ValueProp 
              icon={Users}
              title="Community"
              description="Serving Cayuga, Cortland, Tompkins, and Onondaga as neighbors, not just clients."
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 bg-red-600 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=2678&auto=format&fit=crop')] opacity-10 grayscale mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"></div>
        <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter uppercase mb-12">
            Ready to Build <br/> <span className="text-brand-dark">With Precision?</span>
          </h2>
          <Link 
            to="/#contact" 
            className="inline-flex items-center gap-4 bg-brand-dark text-white px-12 py-6 text-xs font-black uppercase tracking-[0.4em] hover:bg-white hover:text-brand-dark transition-all duration-300"
          >
            Request Site Walk-through <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
