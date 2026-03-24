import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Target, Heart, Award, CheckCircle, ChevronRight, Sparkles, Users, Brain, Rocket, RefreshCw } from 'lucide-react';

// @ts-ignore
import founderImage from '../Images/Founder Image (Tobi).JPG';
// @ts-ignore
import philosophyImage from '../Images/811e4f2c-d2a4-4451-ba80-9ffd31f469a4.jpg';
import { facultyData } from '../data/faculty';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] opacity-5 hidden lg:block" />
        <div className="max-w-360 mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Story & Mission</span>
              <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-8 tracking-tighter leading-[1.1]">
                Healing the <span className="text-accent">Emotional Fabric</span> of Society.
              </h1>
              <p className="text-lg text-primary font-medium mb-10 leading-relaxed">
                GraceMade Institute is a leading global institution dedicated to emotional wellness, behavioral transformation, and relationship education. We believe that healing starts from within and ripples outward to families and communities worldwide.
              </p>
              <Link to="/booking" className="btn-primary">Start Your Journey</Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="bg-primary p-10 rounded-3xl text-white relative shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-bl-full" />
                <div className="flex items-center space-x-6 mb-8">
                  <div className="w-20 h-20 bg-accent rounded-2xl overflow-hidden shadow-xl">
                    <img src={founderImage} alt="Tobiloba GraceMade" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Tobiloba GraceMade</h3>
                    <p className="text-accent font-bold text-[10px] uppercase tracking-widest">Founder & Lead Practitioner</p>
                  </div>
                </div>
                <div className="space-y-6 text-base text-white/90 italic leading-relaxed mb-10 font-medium">
                  "We don't just offer therapy; we offer a redesign of the human experience. Our goal is to equip you with the tools to heal your past and architect your future."
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
                    <p className="text-2xl font-bold text-accent mb-1">18+</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Years Marriage</p>
                  </div>
                  <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
                    <p className="text-2xl font-bold text-accent mb-1">500+</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Lives Impacted</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding px-6 bg-cream">
        <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="reveal p-16 rounded-3xl bg-white border border-ivory shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-charcoal mb-6 tracking-tight">Our Mission</h2>
            <p className="text-primary font-medium leading-relaxed text-base">
              To provide accessible, high-quality emotional and relational education that empowers individuals to heal, transform their behaviors, and build thriving lives and families globally.
            </p>
          </div>
          <div className="reveal p-12 rounded-3xl bg-white border border-ivory shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
              <Shield size={32} />
            </div>
            <h2 className="text-3xl font-bold text-charcoal mb-6 tracking-tight">Our Vision</h2>
            <p className="text-primary font-medium leading-relaxed text-base">
              To be the leading global authority in culturally-informed wellness, recognized for our innovative approach to emotional intelligence, relationship health, and societal transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Extended */}
      <section className="section-padding px-6 bg-white">
        <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="reveal order-2 lg:order-1 relative">
            <div className="aspect-4/5 rounded-[3rem] overflow-hidden shadow-2xl border-12 border-white relative z-10">
              <img 
                src={philosophyImage} 
                alt="Founder Philosophy" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/40 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent/10 rounded-[3rem] z-0" />
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full z-0" />
          </div>
          <div className="reveal order-1 lg:order-2">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">The Founder's Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal mb-10 tracking-tighter leading-[1.1]">Tobiloba GraceMade</h2>
            <div className="space-y-8 text-primary font-medium leading-relaxed text-base">
              <p>Tobiloba is a visionary leader and practitioner with over 18 years of experience in navigating the complexities of human relationships and emotional health.</p>
              <p>As an NLP Master Practitioner and certified Family Systems expert, he has dedicated his life to developing frameworks that work across diverse cultural contexts, blending modern psychology with universal human wisdom.</p>
              <div className="p-10 bg-accent/5 rounded-3xl border border-accent/10">
                <p className="italic text-xl text-charcoal font-bold leading-relaxed">"My work is about helping you find the 'Grace' in your 'Made' — understanding that you were created for wholeness, regardless of your past."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Team */}
      <section className="section-padding px-6 bg-cream">
        <div className="max-w-360 mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Expert Faculty</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal tracking-tighter">The GraceMade Clinical Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facultyData.map((member, i) => (
              <Link 
                key={member.id} 
                to={`/faculty/${member.id}`}
                className="reveal bg-white rounded-3xl overflow-hidden shadow-sm border border-ivory hover:shadow-2xl transition-all group hover:-translate-y-2 block"
              >
                <div className={`${member.color} h-64 overflow-hidden relative`}>
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-charcoal mb-1 leading-tight">{member.name}</h4>
                  <p className="text-[10px] text-accent font-bold uppercase tracking-widest mb-4">{member.role}</p>
                  <p className="text-xs text-primary font-medium leading-relaxed mb-6 line-clamp-3">{member.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-cream rounded-full text-[8px] text-primary font-bold uppercase tracking-widest border border-ivory">Certified</span>
                    <span className="px-3 py-1 bg-cream rounded-full text-[8px] text-primary font-bold uppercase tracking-widest border border-ivory">Expert</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
