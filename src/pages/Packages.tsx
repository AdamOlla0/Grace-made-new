import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, Heart, Shield, Users, Star, ChevronRight } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      title: 'From Wounded to Whole',
      subtitle: '8 Weeks Personal Healing',
      price: 'Quoted',
      header: 'bg-primary',
      desc: 'A deep, guided journey into emotional healing, trauma recovery, and self-discovery.',
      inclusions: ['8 Weekly 1-on-1 Sessions', 'Custom Healing Roadmap', 'Emotional Wellness Toolkit', 'Direct WhatsApp Support'],
      featured: false
    },
    {
      title: 'Marriage Reset Protocol',
      subtitle: '6 Weeks Couples Crisis',
      price: 'Quoted',
      header: 'bg-accent',
      desc: 'Intensive intervention for couples facing deep conflict, betrayal, or disconnection.',
      inclusions: ['6 Intensive Couples Sessions', 'Conflict Resolution Framework', 'Intimacy Rebuilding Plan', 'Emergency Support Access'],
      featured: true,
      popular: true
    },
    {
      title: 'Marriage Readiness',
      subtitle: '8–10 Sessions Premarital',
      price: 'From ₦300,000',
      header: 'bg-primary',
      desc: 'The gold standard for couples intending to build a lifetime of friendship and purpose.',
      inclusions: ['8-10 Foundations Sessions', 'Compatibility Assessment', 'Financial & Family Mapping', 'Lifetime Marriage Blueprint'],
      featured: false
    },
    {
      title: 'The Becoming Blueprint',
      subtitle: 'Singles Self-Discovery',
      price: 'Quoted',
      header: 'bg-[#8b5e34]',
      desc: 'A transformational journey for singles to heal patterns and prepare for healthy love.',
      inclusions: ['4-6 Identity Sessions', 'Pattern Recognition Audit', 'Relational Readiness Plan', 'Confidence Rebirth Tools'],
      featured: false
    },
    {
      title: 'The Wholeness Code',
      subtitle: 'For Professionals',
      price: 'Quoted',
      header: 'bg-charcoal',
      desc: 'High-impact coaching for leaders seeking EQ, balance, and emotional resilience.',
      inclusions: ['Custom Executive Coaching', 'EQ Leadership Assessment', 'Work-Life Integration Plan', 'Stress Management Systems'],
      featured: false
    },
    {
      title: 'Soul Detox',
      subtitle: '7-Day Intensive',
      price: 'Quoted',
      header: 'bg-accent',
      desc: 'A rapid, immersive experience to clear emotional clutter and reset your inner state.',
      inclusions: ['Daily Guided Sessions', 'Intensive Journaling Tools', 'Digital Detox Protocol', 'Post-Detox Integration'],
      featured: false
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] opacity-5 hidden lg:block" />
        <div className="max-w-360 mx-auto relative z-10">
          <div className="max-w-4xl">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Curated Journeys</span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-8 tracking-tighter leading-[1.1]">
              Signature <span className="text-accent">Packages.</span>
            </h1>
            <p className="text-lg text-primary font-medium mb-10 leading-relaxed max-w-2xl">
              Comprehensive clinical programs designed to take you from where you are to where you need to be in your behavioral transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="section-padding px-4 md:px-6 bg-cream">
        <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {packages.map((p, i) => (
            <div 
              key={i} 
              className={`reveal flex flex-col rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2 border-2 ${
                p.featured ? 'border-accent' : 'border-ivory'
              } relative`}
            >
              {p.popular && (
                <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-accent text-white text-[9px] md:text-[10px] font-bold px-3 md:px-4 py-1 md:py-1.5 rounded-full uppercase tracking-widest z-10 shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className={`${p.header} p-6 md:p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/10 rounded-bl-full" />
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 relative z-10">{p.subtitle}</span>
                <h3 className="text-xl md:text-2xl font-bold mt-3 md:mt-4 tracking-tighter leading-tight relative z-10">{p.title}</h3>
              </div>

              <div className="p-6 md:p-8 flex grow flex-col">
                <p className="text-xs md:text-sm text-primary font-medium mb-8 md:mb-10 leading-relaxed">{p.desc}</p>
                
                <div className="space-y-4 md:space-y-5 mb-10 md:mb-12 grow">
                  {p.inclusions.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-3 md:space-x-4 text-[10px] md:text-xs font-medium text-primary">
                      <Sparkles size={14} className="text-accent shrink-0 mt-0.5 md:w-4 md:h-4" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 md:pt-8 border-t-2 border-ivory flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/40 font-bold">Investment</span>
                    <span className="text-xl md:text-2xl font-bold text-charcoal tracking-tighter">{p.price}</span>
                  </div>
                  <Link 
                    to={`/booking?service=${encodeURIComponent(p.title)}`} 
                    className={`px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all shadow-xl hover:-translate-y-1 ${
                      p.featured ? 'bg-accent text-white hover:bg-primary' : 'bg-primary text-white hover:bg-accent'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding px-6 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-4xl mx-auto reveal relative z-10">
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Personalized Support</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight">Not Sure Which Package is Right?</h2>
          <p className="text-lg text-white/80 mb-12 font-medium leading-relaxed">Book a free clinical consultation to discuss your needs and find the perfect journey for your behavioral transformation.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://wa.me/2348099997025" className="bg-accent text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-accent transition-all shadow-2xl hover:-translate-y-1">
              WhatsApp Consultation
            </a>
            <Link to="/contact" className="border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-primary transition-all hover:-translate-y-1">
              Contact Our Intake Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
