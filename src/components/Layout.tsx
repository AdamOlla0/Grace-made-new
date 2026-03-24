import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, MessageCircle, Phone, Mail, MapPin, ChevronRight, ArrowUp, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
// @ts-ignore
import logo from '../Images/Business logo.png';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [showBackToTop, setShowBackToTop] = React.useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
      
      // Reveal animations
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { 
      name: 'Programs', 
      path: '#',
      dropdown: [
        { name: 'Assessments', path: '/assessments' },
        { name: 'Packages', path: '/packages' },
        { name: 'Events', path: '/events' },
      ]
    },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Strip */}
      <div className="bg-primary text-white py-2 px-4 text-center text-sm font-medium z-50 flex flex-wrap items-center justify-center gap-2">
        <Sparkles size={14} className="text-accent shrink-0" />
        <span className="leading-tight text-xs md:text-sm">Begin your journey —{' '}</span>
        <a 
          href="https://wa.me/2348099997025?text=Hi%2C%20I'd%20like%20to%20book%20a%20free%2010-minute%20consultation" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-accent hover:underline leading-tight text-xs md:text-sm"
        >
          Book a FREE 10-min WhatsApp consultation →
        </a>
      </div>

      {/* Sticky Navbar */}
      <nav className="sticky top-0 bg-white z-40 border-b border-ivory">
        <div className="max-w-360 mx-auto px-6 md:px-12">
          <div className="flex justify-between h-24 items-center">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="GRACEMADE Logo" className="h-20 object-contain" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div 
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center space-x-1 text-sm font-bold transition-colors hover:text-accent ${
                        link.dropdown.some(d => isActive(d.path)) ? 'text-accent' : 'text-charcoal'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 w-48 bg-white border border-ivory rounded-2xl shadow-xl py-4 mt-2 z-50"
                        >
                          {link.dropdown.map((d) => (
                            <Link
                              key={d.path}
                              to={d.path}
                              className={`block px-6 py-2 text-sm font-bold hover:bg-cream hover:text-accent transition-colors ${
                                isActive(d.path) ? 'text-accent' : 'text-charcoal'
                              }`}
                            >
                              {d.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-bold transition-colors hover:text-accent ${
                      isActive(link.path) ? 'text-accent' : 'text-charcoal'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <div className="flex items-center space-x-4 ml-4">
                <Link
                  to="/services"
                  className="flex items-center space-x-2 border border-accent text-accent px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-accent hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 10h18" />
                  </svg>
                  <span>Pay Tuition</span>
                </Link>
                <Link to="/booking" className="bg-primary text-white px-6 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                  Appointment
                </Link>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-50 flex flex-col p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display text-2xl font-bold text-charcoal">GRACEMADE</span>
              <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div key={link.name} className="flex flex-col space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40 mt-4">Programs</span>
                    {link.dropdown.map((d) => (
                      <Link
                        key={d.path}
                        to={d.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`text-2xl font-bold ${isActive(d.path) ? 'text-accent' : 'text-charcoal'}`}
                      >
                        {d.name}
                      </Link>
                    ))}
                    <div className="h-px bg-ivory w-1/2 mx-auto mt-4" />
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-2xl font-bold ${isActive(link.path) ? 'text-accent' : 'text-charcoal'}`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Link to="/booking" className="btn-primary mt-4">
                Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white text-charcoal pt-24 pb-12 border-t border-ivory">
        <div className="max-w-360 mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-4">
              <Link to="/" className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-cream rounded-lg flex items-center justify-center text-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
                    <path d="M12 3L4 9v12h16V9l-8-6z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-lg font-bold text-charcoal leading-none tracking-tighter">GRACEMADE</span>
                  <span className="text-[8px] font-bold text-primary tracking-[0.2em] mt-1">HEAL. TRANSFORM. THRIVE.</span>
                </div>
              </Link>
              <p className="text-warm-gray text-sm mb-8 max-w-xs leading-relaxed">
                We provide world-class emotional intelligence training and clinical therapy that empowers individuals to build thriving relationships at GraceMade.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/gracemade_institute/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><MessageCircle size={18} /></a>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <h4 className="font-bold mb-8 text-charcoal uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4 text-sm text-primary font-medium">
                <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
                <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
                <li><Link to="/about" className="hover:text-accent transition-colors">Faculty</Link></li>
                <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-bold mb-8 text-charcoal uppercase tracking-widest text-xs">Our Units</h4>
              <ul className="space-y-4 text-sm text-primary font-medium">
                <li><Link to="#" className="hover:text-accent transition-colors">Relationship Mastery Unit</Link></li>
                <li><Link to="#" className="hover:text-accent transition-colors">Family Life Unit</Link></li>
                <li><Link to="#" className="hover:text-accent transition-colors">Corporate Wellness Unit</Link></li>
                <li><Link to="#" className="hover:text-accent transition-colors">Diagnostics Hub</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-bold mb-8 text-charcoal uppercase tracking-widest text-xs">Contact Us</h4>
              <ul className="space-y-6 text-sm">
                <li className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0"><MapPin size={16} /></div>
                  <span className="text-warm-gray leading-relaxed">11, Goodluck street, Ogudu Extension, Lagos</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><Phone size={16} /></div>
                  <span className="text-warm-gray">+234 809 999 7025</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0"><Mail size={16} /></div>
<span className="text-warm-gray">info@gracemadeinstitue.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-ivory text-[10px] font-bold text-warm-gray uppercase tracking-widest">
            <p>© 2026 GraceMade. All rights reserved.</p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 bg-accent text-white p-3 rounded-full shadow-lg z-50 hover:bg-primary transition-colors"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
