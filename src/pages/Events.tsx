import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Users, MessageCircle, ChevronRight, Sparkles, Circle, GlassWater, Leaf, GraduationCap, Building2, Mic2 } from 'lucide-react';
// @ts-ignore
import eventsBg from '../Images/Gracemade Family Hangout (80).JPG';

const Events = () => {
  const events = [
    {
      title: 'Healing Circles',
      frequency: 'Monthly',
      badge: 'Workshop',
      icon: Circle,
      desc: 'Safe, intimate group sessions focused on specific emotional healing themes.',
      details: { format: 'Virtual/In-person', duration: '2–3 hours', size: '6–12 people', investment: '₦15,000' },
      color: 'bg-primary'
    },
    {
      title: 'Couples Hangout',
      frequency: 'Quarterly',
      badge: 'Social',
      icon: GlassWater,
      desc: 'A relaxed evening for couples to connect, laugh, and learn in a vibrant atmosphere.',
      details: { format: 'In-person (Lagos)', duration: '4 hours', size: '20+ Couples', investment: '₦50,000/couple' },
      color: 'bg-accent'
    },
    {
      title: 'GraceMade Annual Wellness Retreat',
      frequency: 'Yearly',
      badge: 'Annual',
      icon: Leaf,
      desc: 'Our flagship residential experience. 4 days of deep soul-work, rest, and transformation.',
      details: { format: 'Residential', duration: '4 Days', size: 'Limited Spaces', investment: 'From ₦250,000' },
      color: 'bg-accent',
      featured: true
    },
    {
      title: 'Schools & Youth Program',
      frequency: 'On-request',
      badge: 'Youth',
      icon: GraduationCap,
      desc: 'Tailored emotional intelligence and character building for students and young adults.',
      details: { format: 'In-person', duration: 'Custom', size: 'Ages 12–25', investment: 'Custom Quote' },
      color: 'bg-charcoal'
    },
    {
      title: 'Corporate Wellness Day',
      frequency: 'On-request',
      badge: 'Corporate',
      icon: Building2,
      desc: 'Boosting team morale and EQ through specialized workshops and mental health days.',
      details: { format: 'On-site/Virtual', duration: 'Half/Full Day', size: 'Teams', investment: 'Custom Quote' },
      color: 'bg-primary'
    },
    {
      title: 'Special Masterclasses',
      frequency: 'Seasonal',
      badge: 'Seasonal',
      icon: Mic2,
      desc: 'Expert-led deep dives into specific topics like infidelity recovery or parenting EQ.',
      details: { format: 'Virtual (Zoom)', duration: '2 hours', size: 'Open', investment: '₦10,000' },
      color: 'bg-accent'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] opacity-5 hidden lg:block" />
        <div className="max-w-360 mx-auto relative z-10">
          <div className="max-w-4xl">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Community & Connection</span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-8 tracking-tighter leading-[1.1]">
              Events & <span className="text-accent">Retreats.</span>
            </h1>
            <p className="text-lg text-primary font-medium mb-10 leading-relaxed max-w-2xl">
              Join our clinical community experiences designed for collective healing, behavioral learning, and celebration.
            </p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="section-padding px-4 md:px-6 bg-cream">
        <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {events.map((e, i) => (
            <div 
              key={i} 
              className={`reveal flex flex-col rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2 border-2 ${
                e.featured ? 'border-accent' : 'border-ivory'
              }`}
            >
              <div className={`${e.color} p-6 md:p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/10 rounded-bl-full" />
                <div className="flex justify-between items-start relative z-10">
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold bg-white/20 px-3 py-1 rounded-full">{e.badge}</span>
                  <div className="text-white opacity-80"><e.icon size={28} className="md:w-8 md:h-8" /></div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mt-6 md:mt-8 tracking-tighter leading-tight relative z-10">{e.title}</h3>
                <p className="text-[9px] md:text-[10px] text-white/70 uppercase font-bold tracking-[0.2em] mt-2 relative z-10">{e.frequency}</p>
              </div>

              <div className="p-6 md:p-8 flex grow flex-col">
                <p className="text-xs md:text-sm text-primary font-medium mb-8 md:mb-10 leading-relaxed">{e.desc}</p>
                
                <div className="bg-cream p-5 md:p-6 rounded-2xl space-y-3 md:space-y-4 mb-8 md:mb-10 grow border border-ivory">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-primary/40">Format</span>
                    <span className="text-[10px] md:text-xs font-bold text-charcoal">{e.details.format}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-primary/40">Duration</span>
                    <span className="text-[10px] md:text-xs font-bold text-charcoal">{e.details.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-primary/40">Investment</span>
                    <span className="text-[10px] md:text-xs font-bold text-accent">{e.details.investment}</span>
                  </div>
                </div>

                <a 
                  href={`https://wa.me/2348099997025?text=Hi%2C%20I'd%20like%20to%20register%20for%20the%20${encodeURIComponent(e.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-bold uppercase tracking-widest text-[9px] md:text-[10px] flex items-center justify-center gap-3 hover:bg-accent transition-all shadow-xl"
                >
                  <span>Register via WhatsApp</span>
                  <ChevronRight size={16} className="md:w-4.5 md:h-4.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding px-6 bg-charcoal text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: `url(${eventsBg})` , opacity: 0.1, filter: 'grayscale(1)' }} />
        <div className="max-w-4xl mx-auto reveal relative z-10">
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Community</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Never Miss an Event</h2>
          <p className="text-lg text-gray-400 mb-12 font-medium leading-relaxed">Join our clinical community to be the first to know about upcoming retreats, workshops, and hangouts.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="https://chat.whatsapp.com/HXEnfu0E6ryHxfSafVU8ay" className="flex items-center justify-center gap-4 px-10 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
              <MessageCircle size={24} className="text-accent group-hover:scale-110 transition-transform" />
              <span className="font-bold uppercase tracking-widest text-[10px]">Singles Community</span>
            </a>
            <a href="https://chat.whatsapp.com/GpTVkcEXruoJpGhRTjQONN" className="flex items-center justify-center gap-4 px-10 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
              <MessageCircle size={24} className="text-accent group-hover:scale-110 transition-transform" />
              <span className="font-bold uppercase tracking-widest text-[10px]">Married Community</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
