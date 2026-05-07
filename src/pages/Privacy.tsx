import React from 'react';
import { motion } from 'motion/react';
import { Lock, FileText, EyeOff } from 'lucide-react';

const PrivacyPage = () => {
  return (
    <div className="bg-brand-dark min-h-screen text-white pt-32 pb-24 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_30%_30%,_rgba(204,0,0,0.05)_0%,_transparent_50%)] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-red-600"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 flex items-center gap-2">
              <Lock size={14} /> Data Protection
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-none uppercase mb-12">
            PRIVACY <span className="text-red-600">POLICY.</span>
          </h1>
          
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-12">
              KG Spray Foam & Construction Inc. ("we", "our", "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website or engage our services.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-brand-gray/30 p-8 border border-white/5 backdrop-blur-sm">
                <FileText className="text-red-500 mb-6" size={32} />
                <h3 className="text-lg font-black uppercase tracking-widest text-white mb-4">Information Collection</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  We only collect information necessary to provide our services, including your name, contact details, property address, and project specifications submitted through our official quote request forms or direct communication.
                </p>
              </div>
              
              <div className="bg-brand-gray/30 p-8 border border-white/5 backdrop-blur-sm">
                <EyeOff className="text-red-500 mb-6" size={32} />
                <h3 className="text-lg font-black uppercase tracking-widest text-white mb-4">Zero Third-Party Sharing</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  Your data is your property. We do not sell, rent, trade, or otherwise distribute your personal information to third-party marketers, data brokers, or external contractors without your explicit, written consent.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-6 border-b border-white/10 pb-4">How We Use Your Data</h2>
            <ul className="space-y-4 text-slate-300 mb-12 list-disc pl-6">
              <li>To provide accurate estimates and process transactions.</li>
              <li>To communicate regarding scheduling, project updates, and curing protocols.</li>
              <li>To comply with local, state, and federal building codes and regulatory requirements.</li>
              <li>To improve our website functionality and customer service experience.</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-6 border-b border-white/10 pb-4">Security Measures</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              We implement industry-standard security measures to maintain the safety of your personal information. Digital records are stored securely, and physical project documents are handled with strict confidentiality protocols.
            </p>

            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-6 border-b border-white/10 pb-4">Cookies & Analytics</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Our website may use standard "cookies" to enhance user experience. You can choose to set your web browser to refuse cookies, or to alert you when cookies are being sent. We use basic analytics to understand website traffic patterns, which does not identify individual users.
            </p>
            
            <p className="text-sm text-slate-500 italic mt-16">
              Last Updated: May 2024. By using our site and services, you consent to this privacy policy. If you have any questions, please contact us at gulliverkevin04@gmail.com.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPage;
