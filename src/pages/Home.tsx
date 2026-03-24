import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Users, Brain, Rocket, Building2, Baby, Sparkles, RefreshCw, Quote, ChevronRight, MessageCircle, Clock, Calendar, MapPin, Compass } from 'lucide-react';
// @ts-ignore
import hero1 from '../Images/Gracemade Family Hangout (79).JPG';
// @ts-ignore
import hero2 from '../Images/Gracemade Family Hangout (80).JPG';
// @ts-ignore
import hero3 from '../Images/Gracemade Family Hangout (82).JPG';
// @ts-ignore
import hero4 from '../Images/g7pq5zaztu74rz3pd5ny.avif';
// @ts-ignore
import serviceImg from '../Images/Business logo.png';

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const heroImages = [hero1, hero2, hero3, hero4];

  const [wordIndex, setWordIndex] = React.useState(0);
  const words = ["Patterns.", "Cycles.", "Barriers."];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    
    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(wordTimer);
    };
  }, []);

  const faculties = [
    { id: 'premarital', name: 'Premarital', icon: Heart, desc: 'Building strong foundations before the "I Do".' },
    { id: 'marriage', name: 'Marriage', icon: Users, desc: 'Nurturing intimacy and resolving deep conflicts.' },
    { id: 'wellness', name: 'Wellness', icon: Brain, desc: 'Emotional healing and mental wellbeing.' },
    { id: 'personal', name: 'Personal Dev', icon: Rocket, desc: 'Unlocking your potential and breaking patterns.' },
    { id: 'corporate', name: 'Corporate', icon: Building2, desc: 'EQ and wellness for high-performing teams.' },
    { id: 'parenting', name: 'Parenting', icon: Baby, desc: 'Raising emotionally intelligent children.' },
    { id: 'spiritual', name: 'Spiritual', icon: Compass, desc: 'Alignment, purpose, and inner peace.' },
    { id: 'recovery', name: 'Recovery', icon: RefreshCw, desc: 'Navigating life after separation or divorce.' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
        {/* Right side background blob */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] hidden lg:block" />
        
        <div className="max-w-360 mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 py-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest mb-8 w-fit max-w-full">
              <Sparkles size={12} className="shrink-0" />
              <span className="leading-tight">Gracemade Family Wellness & Relationship Clinic in Lagos</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 text-charcoal tracking-tighter">
              Breaking <br />
              <span className="relative inline-block h-[1.1em] overflow-hidden align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-accent block"
                  >
                    {words[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span> <br />
              Building Lives.
            </h1>
            <p className="text-base md:text-lg text-primary font-medium mb-12 max-w-lg leading-relaxed">
              A leading global institution for emotional wellness and relationship education—integrating professional clinical therapy with advanced university-grade coaching.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
              <Link to="/booking" className="btn-primary w-full sm:w-auto text-center">Start Your Healing Journey</Link>
              <Link to="/services" className="btn-outline w-full sm:w-auto justify-center">
                View Our Faculties <ChevronRight size={20} />
              </Link>
            </div>
          </motion.div>

            <div className="relative lg:h-175 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full aspect-4/5 lg:h-full rounded-3xl overflow-hidden border-12 border-white shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  src={heroImages[currentImageIndex]} 
                  alt="GraceMade Experience" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-linear-to-t from-primary/60 to-transparent pointer-events-none" />
              
              {/* Floating Cards */}
              <div className="absolute top-12 -right-8 bg-white p-6 rounded-3xl shadow-xl hidden md:flex items-center space-x-4 max-w-60">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent"><Heart size={24} /></div>
                <div>
                  <p className="text-[8px] font-bold text-primary uppercase tracking-widest">Global Reach</p>
                  <p className="text-base font-bold text-charcoal leading-tight">100% Focused Care</p>
                </div>
              </div>

              <div className="absolute bottom-12 -left-8 bg-white p-6 rounded-3xl shadow-xl hidden md:flex items-center space-x-4 max-w-60">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary"><Sparkles size={24} /></div>
                <div>
                  <p className="text-[8px] font-bold text-primary uppercase tracking-widest">Education Faculty</p>
                  <p className="text-base font-bold text-charcoal leading-tight">5 Accredited Units</p>
                </div>
              </div>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center w-full px-8">
                <p className="text-[10px] font-bold text-white uppercase tracking-[0.3em] mb-2">The Gracemade Experience</p>
                <p className="text-xl font-bold text-white">Heal • Transform • Thrive</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="relative z-20 -mt-20 px-6 md:px-12">
        <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Clock />, title: 'Clinical Hours', sub: 'Mon – Fri: 8am – 6pm', btn: 'View Details', color: 'bg-accent text-white', link: '/contact' },
            { icon: <Calendar />, title: 'Secure Appointment', sub: 'Book your therapy session', btn: 'Fill Intake Form', color: 'bg-white text-charcoal', link: '/booking' },
            { icon: <Users />, title: 'Meet Our Specialist', sub: 'Expert relationship faculty', btn: 'Meet the Faculty', color: 'bg-white text-charcoal', link: '/about' },
            { icon: <MapPin />, title: 'Find Our Clinic', sub: 'Ogudu Extension, Lagos', btn: 'Get Directions', color: 'bg-white text-charcoal', link: '/contact' },
          ].map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`${card.color} p-8 rounded-3xl shadow-md hover:shadow-2xl transition-all flex flex-col items-center text-center border border-ivory/50 cursor-pointer group`}
              onClick={() => window.location.href = card.link}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${card.color.includes('bg-white') ? 'bg-accent/10 text-accent' : 'bg-white/20 text-white'}`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-xs opacity-70 mb-8">{card.sub}</p>
              <Link 
                to={card.link}
                className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${card.color.includes('bg-white') ? 'bg-accent text-white group-hover:bg-primary' : 'bg-white text-accent group-hover:bg-cream'}`}
              >
                {card.btn}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="max-w-360 mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Expert Clinical Care & Education</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal max-w-4xl mx-auto leading-[1.1] tracking-tighter">
              GraceMade Specialized Transformation Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
            <div className="reveal relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl relative">
                <img src={serviceImg} alt="Specialized Therapy" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 right-4 lg:-bottom-6 lg:-right-6 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl flex items-center space-x-3 md:space-x-4 border border-ivory">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center text-white"><Users size={20} className="md:w-6 md:h-6" /></div>
                  <p className="text-[10px] md:text-sm font-black text-primary uppercase tracking-widest">Life Relationship University</p>
                </div>
              </div>
            </div>
            <div className="reveal">
              <h3 className="text-3xl md:text-4xl font-bold text-charcoal mb-8 tracking-tight">Relationship Mastery & Marriage Success</h3>
              <p className="text-lg text-primary font-medium leading-relaxed mb-10">
                GraceMade provides professional, outcome-focused clinical solutions for modern families and complex relationship dynamics. Our holistic methodology integrates clinical psychology with accredited relational education to foster long-term wholeness.
              </p>
              <Link to="/services" className="btn-primary inline-flex items-center gap-2">
                Explore Full Faculties <ChevronRight size={20} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Marriage Readiness Program (Engaged Couples)', desc: 'A structured program designed to help engaged couples build a solid foundation by addressing communication, conflict...' },
              { title: 'Intentional Dating & Marriage Readiness Coaching', desc: 'For singles or dating couples who want to date with purpose and avoid relationship mistakes. Assess compatibility and...' },
              { title: 'Marriage CPR – Emergency Rescue', desc: 'Intensive intervention for couples on the brink of separation. Tools to de-escalate tension and begin healing.' },
              { title: 'EQ for Leaders & Executives', desc: 'Develop high-level emotional intelligence to lead with empathy, clarity, and organizational resilience.' },
            ].map((s, i) => (
              <div key={i} className="glass-card p-8 flex flex-col h-full bg-cream rounded-3xl hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-accent shadow-sm mb-8 border border-ivory">
                  <Sparkles size={24} />
                </div>
                <h4 className="text-xl font-bold text-charcoal mb-6 leading-tight">{s.title}</h4>
                <p className="text-xs text-primary font-medium leading-relaxed mb-10 grow">{s.desc}</p>
                <Link to="/services" className="text-accent font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                  Learn About This Service <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-20">
            <Link to="/services" className="text-primary font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:gap-4 transition-all">
              View All 20+ Transformation Programs <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Special Events Marquee */}
      <section className="bg-charcoal py-8 overflow-hidden border-y border-white/10 relative z-10">
        <div className="flex whitespace-nowrap animate-marquee">
          {[
            "Healing Circles Workshop - Register Now!",
            "Couples Hangout - Quarterly Event",
            "GraceMade Annual Wellness Retreat - Limited Spaces!",
            "EQ for Leaders & Executives - New Intake",
            "Marriage Readiness Program - Starting Soon!",
            "Healing Circles Workshop - Register Now!",
            "Couples Hangout - Quarterly Event",
            "GraceMade Annual Wellness Retreat - Limited Spaces!",
            "EQ for Leaders & Executives - New Intake",
            "Marriage Readiness Program - Starting Soon!"
          ].map((text, i) => (
            <div key={i} className="flex items-center space-x-12 px-12">
              <span className="text-accent font-bold uppercase tracking-[0.2em] text-lg md:text-2xl">{text}</span>
              <Sparkles size={24} className="text-white/20" />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-cream">
        <div className="max-w-360 mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Real Results & Client Success</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal tracking-tighter">Stories from the GraceMade Global Family</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* ... */}
            {[
              { quote: "The sessions gave us the tools to communicate better and understanding each other's values.", name: "John and Adenrele", sub: "Marriage Readiness Clients in Lagos" },
              { quote: "I can't believe real change is possible. I was stuck in cycles I couldn't break. Now I'm showing up like an odogwu.", name: "Omotolani D.", sub: "Personal Healing Journey in Lagos" },
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-ivory relative overflow-hidden hover:shadow-md transition-all hover:-translate-y-1">
                <Sparkles className="absolute top-8 left-8 text-accent opacity-20" size={40} />
                <p className="text-xl text-primary font-medium italic mb-12 leading-relaxed relative z-10">"{t.quote}"</p>
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-xl font-bold text-accent">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal">{t.name}</h4>
                    <p className="text-[10px] text-primary font-medium uppercase tracking-widest">{t.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-white">
        <div className="max-w-360 mx-auto">
          <div className="bg-cream p-12 md:p-16 rounded-3xl border border-ivory flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 tracking-tight">Join the Inner Circle</h2>
              <p className="text-base text-primary font-medium leading-relaxed">
                Subscribe for exclusive insights on emotional mastery, relationship growth, and university updates from GraceMade.
              </p>
            </div>
            <div className="w-full lg:w-auto grow max-w-2xl">
              <div className="bg-white p-2 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center border border-ivory">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full sm:grow px-6 py-4 text-sm font-medium focus:outline-none"
                />
                <button className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-all mt-2 sm:mt-0">
                  Subscribe <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
