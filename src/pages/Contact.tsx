import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageCircle, Mail, Instagram, Facebook, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] opacity-5 hidden lg:block" />
        <div className="max-w-360 mx-auto relative z-10">
          <div className="max-w-4xl">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Get in Touch</span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-8 tracking-tighter leading-[1.1]">
              We're Here to <span className="text-accent">Listen.</span>
            </h1>
            <p className="text-lg text-primary font-medium mb-10 leading-relaxed max-w-2xl">
              Whether you have a question about our clinical programs or you're ready to begin your behavioral transformation, we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding px-6 bg-cream">
        <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Contact Info */}
          <div className="lg:col-span-5 reveal">
            <div className="lg:sticky lg:top-32">
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Contact Information</span>
              <h2 className="text-3xl md:text-5xl font-bold text-charcoal mb-6 md:mb-8 tracking-tighter leading-tight">Reach Out <br className="hidden md:block"/>Directly</h2>
              <p className="text-primary font-medium mb-8 md:mb-12 leading-relaxed text-sm md:text-base opacity-80">
                Our clinical intake team responds to all inquiries within 24 hours. For urgent behavioral matters, WhatsApp is the fastest way to reach us.
              </p>

              <div className="grid grid-cols-1 gap-3 md:gap-4 mb-8 md:mb-12">
                {[
                  { label: 'Office Address', value: '11 Goodluck Street, Ogudu, Lagos', icon: <MapPin /> },
                  { label: 'WhatsApp (Preferred)', value: '08099997025', icon: <MessageCircle />, link: 'https://wa.me/2348099997025' },
                  { label: 'Phone Call', value: '08099997025', icon: <Phone />, link: 'tel:08099997025' },
                  { label: 'Email Address', value: 'info@gracemadeinstitute.com', icon: <Mail />, link: 'mailto:info@gracemadeinstitute.com' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-4 md:space-x-6 p-4 md:p-5 bg-white rounded-2xl border border-black/5 shadow-sm group transition-all hover:border-accent/20"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-cream rounded-xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all shrink-0 shadow-inner">
                      {React.cloneElement(item.icon as React.ReactElement, { size: 18 })}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-primary/40 font-bold mb-0.5">{item.label}</p>
                      {item.link ? (
                        <a href={item.link} className="text-xs md:text-sm font-bold text-charcoal hover:text-accent transition-colors block truncate">{item.value}</a>
                      ) : (
                        <p className="text-xs md:text-sm font-bold text-charcoal truncate">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-charcoal p-8 rounded-3xl shadow-2xl mb-12 relative overflow-hidden text-white">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-accent"><Clock size={20} /></div>
                  <h3 className="text-lg font-bold">Clinical Hours</h3>
                </div>
                <div className="space-y-4 text-xs font-medium">
                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span className="text-white/40 uppercase text-[9px] font-bold tracking-widest">Monday – Friday</span>
                    <span className="font-bold">8:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span className="text-white/40 uppercase text-[9px] font-bold tracking-widest">Saturday</span>
                    <span className="font-bold">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40 uppercase text-[9px] font-bold tracking-widest">Sunday</span>
                    <span className="text-accent font-bold italic">By Appointment Only</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                {[
                  { icon: <Instagram />, link: 'https://instagram.com/gracemade_institute' },
                  { icon: <Facebook />, link: '#' },
                  { icon: <MessageCircle />, link: 'https://wa.me/2348099997025' }
                ].map((social, i) => (
                  <motion.a 
                    key={i} 
                    href={social.link}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className="w-12 h-12 bg-white border border-black/5 text-primary rounded-xl flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-sm"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 reveal">
            <div className="bg-white p-6 md:p-12 rounded-4xl md:rounded-[2.5rem] border border-black/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-primary via-accent to-primary" />
              
              <div className="flex items-center justify-between mb-8 md:mb-12">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-charcoal tracking-tighter">Send a Message</h3>
                  <p className="text-[10px] md:text-xs text-primary/60 font-medium mt-1 uppercase tracking-widest">We'll get back to you within 24 hours</p>
                </div>
                <div className="hidden sm:flex w-16 h-16 bg-accent/5 rounded-full items-center justify-center text-accent">
                  <Sparkles size={24} />
                </div>
              </div>

              <form className="space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">First Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                      placeholder="e.g. Tobiloba" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                      placeholder="e.g. GraceMade" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                      placeholder="hello@example.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                      placeholder="+234 ..." 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">Faculty of Interest</label>
                  <div className="relative">
                    <select className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer">
                      <option>Premarital Faculty</option>
                      <option>Marriage Faculty</option>
                      <option>Wellness Faculty</option>
                      <option>Personal Development</option>
                      <option>Corporate EQ</option>
                      <option>Other</option>
                    </select>
                    <div className="absolute right-5 md:right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary/40">
                      <ChevronRight size={16} className="rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">Your Message</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-medium text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                    placeholder="How can we help you on your journey?"
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-primary/60 font-bold ml-1">How did you hear about us?</label>
                  <div className="relative">
                    <select className="w-full bg-cream/50 border border-black/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer">
                      <option>Instagram</option>
                      <option>Referral</option>
                      <option>Search Engine</option>
                      <option>Event</option>
                      <option>Other</option>
                    </select>
                    <div className="absolute right-5 md:right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary/40">
                      <ChevronRight size={16} className="rotate-90" />
                    </div>
                  </div>
                </div>

                <motion.button 
                  type="submit" 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-accent transition-all shadow-xl shadow-primary/20"
                >
                  Send Message
                </motion.button>
                
                <p className="text-center text-[10px] font-bold uppercase tracking-widest text-primary/40 mt-6">
                  Or WhatsApp us directly at <a href="https://wa.me/2348099997025" className="text-accent font-bold hover:underline">08099997025</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Strip */}
      <section className="section-padding px-6 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-4xl mx-auto reveal relative z-10">
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Direct Access</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight">Prefer a Direct Conversation?</h2>
          <p className="text-lg text-white/80 mb-12 leading-relaxed font-medium">
            Skip the form and talk to our clinical intake team directly. We're available for a free 10-minute consultation to help you find the right path for your transformation.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://wa.me/2348099997025" className="bg-accent text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] flex items-center gap-3 hover:bg-white hover:text-accent transition-all shadow-2xl hover:-translate-y-1">
              <MessageCircle size={20} />
              <span>Free Consultation</span>
            </a>
            <Link to="/booking" className="border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] flex items-center gap-3 hover:bg-white hover:text-primary transition-all hover:-translate-y-1">
              <span>Full Booking Form</span>
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
