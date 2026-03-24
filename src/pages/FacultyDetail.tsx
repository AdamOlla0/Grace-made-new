import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Mail, Linkedin, Sparkles, CheckCircle, Heart, Brain, Target, Shield, Award, Users, Star } from 'lucide-react';
import { facultyData } from '../data/faculty';

const FacultyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = facultyData.find(m => m.id === id);

  if (!member) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-3xl font-bold text-charcoal mb-4">Faculty Member Not Found</h2>
        <Link to="/about" className="btn-primary">Back to Faculty</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-360 mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="mb-12 flex items-center gap-3 text-primary/40 font-bold uppercase tracking-widest text-[10px] hover:text-primary transition-all"
        >
          <ChevronLeft size={16} /> Back to Faculty
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-4/5 rounded-[3rem] overflow-hidden border-12 border-white shadow-2xl relative z-10">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </div>
            {/* Decorative Elements */}
            <div className={`absolute -bottom-6 -right-6 w-64 h-64 ${member.color} rounded-[3rem] opacity-10 z-0`} />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent rounded-4xl opacity-10 z-0" />
          </motion.div>

          {/* Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7"
          >
            <span className="bg-accent/10 text-accent px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 inline-block">
              Gracemade Faculty
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-4 tracking-tighter leading-tight">
              {member.name}
            </h1>
            <p className="text-xl md:text-2xl font-bold text-primary mb-10 tracking-tight">
              {member.role}
            </p>

            <div className="space-y-8 text-primary font-medium leading-relaxed text-base mb-12 max-w-3xl">
              {member.fullBio.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 mb-16">
              <Link to="/booking" className="btn-primary flex items-center gap-3 px-10 py-5">
                Book Session <Mail size={18} />
              </Link>
              {member.linkedin && (
                <a 
                  href={member.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-outline flex items-center gap-3 px-10 py-5"
                >
                  Connect <Linkedin size={18} />
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-24">
          {/* Specializations */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-cream p-12 rounded-[3rem] border border-ivory shadow-sm"
          >
            <div className="flex items-center gap-6 mb-10">
              <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Target size={28} />
              </div>
              <h3 className="text-3xl font-bold text-charcoal tracking-tight">Specializations</h3>
            </div>
            <ul className="space-y-6">
              {member.specializations.map((spec, i) => (
                <li key={i} className="flex items-center gap-4 text-primary font-bold">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Therapeutic Approach */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[3rem] border border-ivory shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full z-0" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Heart size={28} />
                </div>
                <h3 className="text-3xl font-bold text-charcoal tracking-tight">Therapeutic Approach</h3>
              </div>
              <p className="text-lg text-primary font-medium leading-relaxed mb-12 border-b border-ivory pb-12">
                {member.approach}
              </p>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-6">Core Values</p>
                <div className="flex flex-wrap gap-3">
                  {member.coreValues.map((value, i) => (
                    <span key={i} className="px-5 py-2.5 bg-primary/5 rounded-full text-xs font-bold text-primary border border-primary/10">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDetail;
