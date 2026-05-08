import { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation 
} from 'react-router-dom';
import { 
  ShieldCheck, 
  Thermometer, 
  CheckCircle, 
  MapPin, 
  Hammer, 
  Paintbrush, 
  Phone, 
  Mail, 
  Map as MapIcon, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight,
  TrendingDown,
  Droplets,
  Zap,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import HomePage from './pages/Home';
import SprayFoamPage from './pages/services/SprayFoam';
import NewBuildPage from './pages/services/NewBuild';
import InsulationPage from './pages/services/Insulation';
import RemodelPage from './pages/services/Remodel';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import SafetyPage from './pages/Safety';
import PrivacyPage from './pages/Privacy';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Check if we are viewing the About section (between Services and Contact)
      const services = document.getElementById('services');
      const contact = document.getElementById('contact');
      
      if (services && contact) {
        const servicesRect = services.getBoundingClientRect();
        const contactRect = contact.getBoundingClientRect();
        
        // Hide navbar when Services is mostly above the viewport and Contact is below
        if (servicesRect.bottom < 80 && contactRect.top > 80) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { title: 'SPRAY FOAM', path: '/services/spray-foam' },
    { title: 'INSULATION', path: '/services/insulation' },
    { title: 'REMODEL', path: '/services/remodel' },
    { title: 'NEW CONSTRUCTION', path: '/services/new-build' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-24 flex items-center ${isScrolled ? 'bg-brand-dark/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'} ${isHidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 pointer-events-auto'}`}>
      <div className="max-w-[1440px] h-full mx-auto px-6 md:px-12 w-full flex justify-between items-center">
        <Link to="/" className="h-16 flex items-center shrink-0 mr-8">
          <img src="/new-logo-black.jpeg" alt="KG Spray Foam & Construction" className="h-full object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-10 text-[10px] font-black tracking-[0.3em]">
            <Link to="/" className={`${location.pathname === '/' ? 'text-red-600' : 'text-white'} hover:text-red-500 transition-colors uppercase`}>HOME</Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative group h-full flex items-center"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button className={`flex items-center gap-1 ${location.pathname.startsWith('/services') ? 'text-red-600' : 'text-white'} hover:text-red-500 transition-colors uppercase outline-none cursor-pointer py-8`}>
                SERVICES <ChevronDown size={12} className={`transition-transform duration-300 ${isServicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isServicesDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-20 left-0 w-64 bg-brand-gray border border-white/10 shadow-2xl py-6 backdrop-blur-xl"
                  >
                    {services.map((s) => (
                      <Link 
                        key={s.path}
                        to={s.path}
                        className="block px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 hover:bg-white/5 transition-all border-l-2 border-transparent hover:border-red-600"
                        onClick={() => setIsServicesDropdownOpen(false)}
                      >
                        {s.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/about" className="text-white hover:text-red-500 transition-colors uppercase">ABOUT</Link>
            <Link to="/contact" className={`${location.pathname === '/contact' ? 'text-red-600' : 'text-white'} hover:text-red-500 transition-colors uppercase`}>CONTACT</Link>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="h-8 w-px bg-white/10"></div>
            <a href="tel:3155150939" className="flex items-center gap-3 text-white group text-[10px] font-black tracking-widest uppercase">
              <div className="w-10 h-10 bg-red-600 flex items-center justify-center group-hover:bg-white transition-colors">
                <Phone size={16} className="group-hover:text-brand-dark transition-colors" />
              </div>
              <span>(315) 515-0939</span>
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-24 left-0 right-0 bg-brand-dark border-b border-white/5 overflow-hidden md:hidden z-50 shadow-2xl"
          >
            <div className="flex flex-col p-8 gap-8 text-white font-black text-xs tracking-[0.3em] uppercase">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <div className="flex flex-col gap-4 pl-4 border-l border-white/10">
                <span className="text-[9px] text-white/30">SERVICES</span>
                {services.map(s => (
                  <Link key={s.path} to={s.path} onClick={() => setIsMobileMenuOpen(false)} className="text-sm hover:text-red-500">{s.title}</Link>
                ))}
              </div>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
              <a href="tel:3155150939" className="flex items-center gap-4 text-red-500 font-black pt-6 border-t border-white/5">
                <Phone size={20} /> (315) 515-0939
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};


// --- Shared Components ---

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);
    }
  }, [pathname, hash]);
  
  return null;
};

const Footer = () => (
  <footer className="bg-brand-dark py-24 border-t border-white/5 relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none">
      <img 
        src="/spray-foam-footer.png" 
        alt="" 
        className="w-full h-full object-cover grayscale brightness-50 contrast-125 opacity-70"
      />
      <div className="absolute inset-0 bg-brand-dark/50"></div>
    </div>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_rgba(204,0,0,0.05)_0%,_transparent_70%)] pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center relative z-10">
      <div className="mb-16 flex justify-center">
        <Link to="/">
          <img 
            src="/new-logo-black.jpeg" 
            alt="KG Spray Foam & Construction" 
            className="h-24 md:h-32 object-contain" 
            style={{ 
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 80%)',
              maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 80%)'
            }}
          />
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24 w-full max-w-4xl">
        <div className="text-center group cursor-pointer">
          <div className="text-[10px] font-black text-red-500 uppercase tracking-[0.4em] mb-6 group-hover:text-white transition-colors">Location</div>
          <div className="text-white font-bold opacity-60 text-sm tracking-wide">1410 LICK ST<br/>MORAVIA, NY 13118</div>
        </div>
        <div className="text-center group cursor-pointer">
          <div className="text-[10px] font-black text-red-500 uppercase tracking-[0.4em] mb-6 group-hover:text-white transition-colors">Direct</div>
          <a href="tel:3155150939" className="text-white font-bold opacity-60 text-sm hover:opacity-100 transition-all block">(315) 515-0939</a>
        </div>
        <div className="text-center group cursor-pointer">
          <div className="text-[10px] font-black text-red-500 uppercase tracking-[0.4em] mb-6 group-hover:text-white transition-colors">Digital</div>
          <a href="mailto:gulliverkevin04@gmail.com" className="text-white font-bold opacity-60 text-sm hover:opacity-100 transition-all block uppercase break-all">GULLIVERKEVIN04<br/>@GMAIL.COM</a>
        </div>
      </div>

      <div className="pt-16 border-t border-white/5 w-full flex flex-col md:flex-row justify-between items-center gap-10">
        <p className="text-slate-600 text-[10px] uppercase font-black tracking-[0.3em]">© 2024 KG Construction Inc.</p>
        <div className="flex gap-12">
          <a href="https://www.facebook.com/people/KG-Spray-Foam-and-Construction-Inc/61588278316073/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-[0.3em]">Facebook</a>
          <Link to="/safety" className="text-slate-600 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-[0.3em]">Safety Standards</Link>
          <Link to="/privacy" className="text-slate-600 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-[0.3em]">Privacy</Link>
        </div>
      </div>
    </div>
  </footer>
);

function AppContent() {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-['Inter',sans-serif] text-slate-900 flex flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/spray-foam" element={<SprayFoamPage />} />
          <Route path="/services/new-build" element={<NewBuildPage />} />
          <Route path="/services/insulation" element={<InsulationPage />} />
          <Route path="/services/remodel" element={<RemodelPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </div>
      {!isContactPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}


