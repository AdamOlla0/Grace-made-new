import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, Monitor, MapPin, MessageCircle, ChevronRight, Sparkles, Heart, Brain, Rocket, Building2, Baby, RefreshCw, Users, User, ShieldCheck, Star, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
// @ts-ignore
import servicesImage from '../Images/Gracemade Family Hangout (82).JPG';

const Services = () => {
  const location = useLocation();
  const [activeFaculty, setActiveFaculty] = useState('premarital');

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveFaculty(id);
      }
    }
  }, [location]);

  const faculties = [
    { id: 'premarital', name: 'Premarital', icon: Heart, tagline: 'Foundations for a lifetime.' },
    { id: 'marriage', name: 'Marriage', icon: Users, tagline: 'Healing and redesigning your union.' },
    { id: 'wellness', name: 'Wellness', icon: Brain, tagline: 'Healing the inner self.' },
    { id: 'personal', name: 'Personal Dev', icon: Rocket, tagline: 'Unlocking your best self.' },
    { id: 'corporate', name: 'Corporate', icon: Building2, tagline: 'EQ for professional success.' },
    { id: 'parenting', name: 'Parenting', icon: Baby, tagline: 'Raising wholesome families.' },
    { id: 'spiritual', name: 'Spiritual', icon: Compass, tagline: 'Inner alignment and purpose.' },
    { id: 'recovery', name: 'Recovery', icon: RefreshCw, tagline: 'New beginnings after loss.' },
  ];

  const programs: Record<string, any[]> = {
    premarital: [
      { title: 'Marriage Readiness', type: 'Coaching', price: '₦300,000', duration: '8–10 sessions', format: 'Virtual/In-person', desc: 'Comprehensive preparation for couples intending to marry.' },
      { title: 'Intentional Dating', type: 'Course', price: '₦100,000', duration: '4 weeks', format: 'Virtual', desc: 'Learn how to date with purpose and clarity.' },
      { title: 'Finding the Right Partner', type: 'Self-Paced', price: '₦50,000', duration: 'Self-paced', format: 'Digital', desc: 'A guide to identifying compatible life partners.' },
      { title: 'Relationship 101', type: 'Course', price: '₦50,000', duration: 'Self-paced', format: 'Digital', desc: 'The fundamentals of healthy relating.' },
      { title: 'EQ for Relationships', type: 'Course', price: '₦50,000', duration: 'Self-paced', format: 'Digital', desc: 'Developing emotional intelligence for connection.' },
      { title: 'REWIRE Mentorship', type: 'Group', price: '₦50,000/mo', duration: '6 months', format: 'Virtual Group', desc: 'Ongoing mentorship for singles and dating couples.' },
    ],
    marriage: [
      { title: 'Marriage CPR', type: 'Intensive', price: '₦500,000', duration: '8–12 weeks', format: 'Virtual/In-person', desc: 'Crisis intervention for marriages on the brink.' },
      { title: 'Fidelity Recovery', type: 'Therapy', price: '₦350,000', duration: '6–8 weeks', format: 'Virtual/In-person', desc: 'Healing the deep wounds of betrayal and infidelity.' },
      { title: 'Ultimate Marriage Redesign', type: 'Coaching', price: '₦500,000', duration: 'Custom', format: 'In-person', desc: 'A complete overhaul of your marital dynamics.' },
      { title: 'Building the Dream Team', type: 'Coaching', price: '₦100,000', duration: '2 sessions', format: 'Virtual', desc: 'Aligning your vision and goals as a couple.' },
      { title: 'Legacy Mentorship', type: 'Mentorship', price: '₦500,000/yr', duration: '1 year', format: 'Exclusive', desc: 'Long-term guidance for high-impact couples.' },
    ],
    wellness: [
      { title: 'Childhood Trauma Healing', type: 'Therapy', price: 'Quoted', duration: '4 sessions', format: 'Virtual/In-person', desc: 'Addressing the roots of adult patterns.' },
      { title: 'Anxiety & Panic Recovery', type: 'Therapy', price: 'Quoted', duration: '4 sessions', format: 'Virtual/In-person', desc: 'Tools and healing for emotional regulation.' },
      { title: 'Inner Child Work', type: 'Therapy', price: 'Quoted', duration: '4 sessions', format: 'Virtual/In-person', desc: 'Reconnecting with and healing your younger self.' },
      { title: 'Shame & Guilt Release', type: 'Therapy', price: 'Quoted', duration: '4 sessions', format: 'Virtual/In-person', desc: 'Breaking free from heavy emotional burdens.' },
      { title: 'Grief Recovery', type: 'Therapy', price: 'Quoted', duration: '4 sessions', format: 'Virtual/In-person', desc: 'Navigating loss with grace and support.' },
      { title: 'Confidence & Identity', type: 'Coaching', price: 'Quoted', duration: '4 sessions', format: 'Virtual/In-person', desc: 'Rediscovering who you are and your worth.' },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Hero */}
      <section className="relative pt-32 pb-24 px-6 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] opacity-5 hidden lg:block" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50" />
        <div className="max-w-360 mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Specialized Programs</span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-8 tracking-tighter leading-[1.1]">
              Find Your Path to <br />
              <span className="text-accent relative inline-block">
                Wholeness.
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 100 8" preserveAspectRatio="none">
                  <path d="M0 7 C 20 2 80 2 100 7" stroke="#F27D26" strokeWidth="3" fill="transparent" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="text-lg text-primary font-medium mb-10 leading-relaxed max-w-xl">
              Explore our diverse range of faculties designed to provide clinical healing, behavioral transformation, and relationship growth for every area of your life.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="aspect-square bg-cream rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white relative">
              <img 
                src={servicesImage} 
                alt="Path to Wholeness" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/40 to-transparent" />
              <div className="absolute bottom-12 left-12 right-12 text-white">
                <p className="text-sm font-bold uppercase tracking-widest mb-2">The Gracemade Way</p>
                <p className="text-2xl font-bold">Clinical Excellence Meets Relational Mastery</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-accent rounded-3xl flex items-center justify-center text-white shadow-xl rotate-12">
              <Sparkles size={40} />
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary rounded-full flex items-center justify-center text-white shadow-xl -rotate-12 border-4 border-white">
              <Heart size={48} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Faculty Nav */}
      <div className="sticky top-24 bg-white/80 backdrop-blur-md border-b border-ivory z-30 shadow-sm overflow-x-auto no-scrollbar">
        <div className="max-w-360 mx-auto px-4 md:px-6 flex space-x-3 md:space-x-4 py-4 md:py-6">
          {faculties.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setActiveFaculty(f.id);
                const element = document.getElementById(f.id);
                if (element) {
                  const offset = 160; // Navbar + Sticky Nav height
                  const bodyRect = document.body.getBoundingClientRect().top;
                  const elementRect = element.getBoundingClientRect().top;
                  const elementPosition = elementRect - bodyRect;
                  const offsetPosition = elementPosition - offset;
                  window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                  });
                }
              }}
              className={`whitespace-nowrap px-6 md:px-8 py-2.5 md:py-3 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all flex items-center ${
                activeFaculty === f.id 
                  ? 'bg-primary text-white shadow-xl scale-105' 
                  : 'bg-cream text-primary hover:bg-ivory border border-ivory'
              }`}
            >
              <span className="mr-2 opacity-70"><f.icon size={12} className="md:w-3.5 md:h-3.5" /></span>
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Faculty Sections */}
      <div className="pb-24">
        {faculties.map((f, idx) => (
          <section 
            key={f.id} 
            id={f.id} 
            className={`section-padding px-6 ${idx % 2 === 0 ? 'bg-white' : 'bg-cream'}`}
          >
              <div className="max-w-360 mx-auto">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8 mb-12 md:mb-16 reveal">
                <div className="flex items-center space-x-6 md:space-x-8">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl flex items-center justify-center text-primary shadow-xl border border-ivory shrink-0">
                    <f.icon size={32} className="md:w-10 md:h-10" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-5xl font-bold text-charcoal mb-1 md:mb-2 tracking-tight">{f.name} Faculty</h2>
                    <p className="text-accent font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em]">{f.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(programs[f.id] || []).map((p, pIdx) => (
                  <div key={pIdx} className="reveal bg-white rounded-3xl p-6 md:p-8 border border-ivory shadow-sm hover:shadow-2xl transition-all group flex flex-col relative overflow-hidden hover:-translate-y-2">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:scale-150" />
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <h3 className="text-xl font-bold text-charcoal leading-tight max-w-[80%]">{p.title}</h3>
                      <span className="text-[8px] font-bold uppercase tracking-widest bg-accent/10 text-accent px-3 py-1.5 rounded-full">
                        {p.type}
                      </span>
                    </div>
                    <p className="text-xs text-primary font-medium mb-10 grow leading-relaxed relative z-10">{p.desc}</p>
                    
                    <div className="grid grid-cols-2 gap-6 mb-10 text-[10px] font-bold text-primary uppercase tracking-widest relative z-10">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-ivory rounded-lg flex items-center justify-center text-accent"><Clock size={16} /></div>
                        <span>{p.duration}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-ivory rounded-lg flex items-center justify-center text-accent"><Monitor size={16} /></div>
                        <span>{p.format}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-ivory relative z-10">
                      <span className="text-2xl font-bold text-charcoal tracking-tighter">{p.price}</span>
                      <div className="flex space-x-3">
                        <Link 
                          to={`/booking?service=${encodeURIComponent(p.title)}`} 
                          className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center hover:bg-accent transition-all shadow-lg hover:-translate-y-1"
                          title="Book Now"
                        >
                          <ChevronRight size={24} />
                        </Link>
                        <a 
                          href={`https://wa.me/2348099997025?text=Hi%2C%20I'd%20like%20to%20ask%20about%20the%20${encodeURIComponent(p.title)}%20program.`}
                          className="w-12 h-12 border-2 border-primary text-primary rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm hover:-translate-y-1"
                          title="Ask Us"
                        >
                          <MessageCircle size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
                {(!programs[f.id] || programs[f.id].length === 0) && (
                  <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-ivory">
                    <Sparkles className="mx-auto text-accent mb-4 opacity-30" size={48} />
                    <p className="text-primary font-black text-sm uppercase tracking-widest">Programs for this faculty are currently being updated.</p>
                    <p className="text-xs text-warm-gray mt-2">Please contact our clinic for more details.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="section-padding bg-primary text-white text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100" stroke="white" fill="transparent" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto reveal relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Not Sure Where to Start?</h2>
          <p className="text-lg text-white/80 mb-12 font-medium">Our clinical team is here to help you find the perfect program for your specific healing or growth needs.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://wa.me/2348099997025" className="btn-gold">Chat with a Consultant</a>
            <Link to="/booking" className="btn-outline border-white text-white hover:bg-white hover:text-primary">Book Intake Session</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
