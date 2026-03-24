import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Check, MessageCircle, Phone, Mail, ChevronRight, ChevronLeft, ShieldCheck, Monitor, MapPin, Sparkles } from 'lucide-react';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: searchParams.get('service') || '',
    price: '',
    type: '',
    format: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    preferredDay: '',
    preferredTime: '',
    situation: '',
    priorTherapy: '',
    paymentMethod: ''
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const PAYSTACK_PUBLIC_KEY = 'pk_live_1a93e378a25def7ee6e56920a9610c01354e58d0';

  useEffect(() => {
    if (!(window as any).PaystackPop) {
      const script = document.createElement('script');
      script.src = 'https://js.paystack.co/v1/inline.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const steps = [
    { id: 1, name: 'Choose Service' },
    { id: 2, name: 'Select Format' },
    { id: 3, name: 'Your Details' },
    { id: 4, name: 'Review & Pay' }
  ];

  const faculties = [
    { 
      name: 'Premarital', 
      services: [
        { name: 'Marriage Readiness', price: '₦300,000', duration: '8–10 sessions' },
        { name: 'Intentional Dating', price: '₦100,000', duration: '4 weeks' },
        { name: 'Finding the Right Partner', price: '₦50,000', duration: 'Self-paced' }
      ] 
    },
    { 
      name: 'Marriage', 
      services: [
        { name: 'Marriage CPR', price: '₦500,000', duration: '8–12 weeks' },
        { name: 'Fidelity Recovery', price: '₦350,000', duration: '6–8 weeks' },
        { name: 'Building the Dream Team', price: '₦100,000', duration: '2 sessions' }
      ] 
    },
    {
      name: 'Wellness',
      services: [
        { name: 'Childhood Trauma Healing', price: 'Quoted', duration: '4 sessions' },
        { name: 'Anxiety & Panic Recovery', price: 'Quoted', duration: '4 sessions' },
        { name: 'Inner Child Work', price: 'Quoted', duration: '4 sessions' }
      ]
    }
  ];

  const handleNext = () => {
    if (step === 1 && !formData.service) return alert('Please select a service');
    if (step === 2 && (!formData.type || !formData.format)) return alert('Please select type and format');
    if (step === 3 && (!formData.firstName || !formData.email || !formData.phone)) return alert('Please fill in required details');
    
    if (step < 4) setStep(step + 1);
    else handleSubmit();
  };

  const handlePaystackPayment = () => {
    if (!(window as any).PaystackPop) {
      return alert('Payment gateway is not loaded yet. Please try again in a moment.');
    }

    const normalizedAmount = formData.price
      .replace(/[^0-9]/g, '')
      .trim();

    const amountKobo = Number(normalizedAmount) > 0 ? Number(normalizedAmount) * 100 : 100000; // default 1000NGN
    const handler = (window as any).PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: formData.email || 'client@gracemade.com',
      amount: amountKobo,
      currency: 'NGN',
      ref: `GM-${Date.now()}`,
      metadata: {
        custom_fields: [
          { display_name: 'Full Name', variable_name: 'full_name', value: `${formData.firstName} ${formData.lastName}` },
          { display_name: 'Phone', variable_name: 'phone', value: formData.phone }
        ]
      },
      callback(response: any) {
        if (response.status === 'success' || response.reference) {
          setIsSuccess(true);
        }
      },
      onClose() {
        alert('Payment process was closed before completion.');
      }
    });

    handler.openIframe();
  };

  const handleSubmit = () => {
    if (formData.paymentMethod === 'paystack') {
      return handlePaystackPayment();
    }

    if (formData.paymentMethod === 'whatsapp') {
      const message = `Hi GraceMade! I'd like to book a session.\n\nService: ${formData.service}\nType: ${formData.type}\nFormat: ${formData.format}\nName: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nInvestment: ${formData.price}`;
      window.open(`https://wa.me/2348099997025?text=${encodeURIComponent(message)}`, '_blank');
      setIsSuccess(true);
      return;
    }

    if (formData.paymentMethod === 'transfer') {
      alert('Please check your email for bank transfer instructions and complete payment.');
      setIsSuccess(true);
      return;
    }

    alert('Please select a payment method.');
  };

  return (
    <div className="bg-cream min-h-screen py-24 px-6">
      <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-32">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Secure Your Session</span>
            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-6 tracking-tighter">Start Your Journey.</h1>
            <p className="text-base text-primary font-medium mb-12 leading-relaxed">Begin your path towards clinical healing and behavioral transformation. Follow our structured intake process.</p>
            
            {/* Progress Indicator */}
            <div className="space-y-8 mb-12">
              {steps.map((s) => (
                <div key={s.id} className="flex items-center space-x-6">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${
                    step === s.id ? 'bg-primary border-primary text-white shadow-xl scale-110' : 
                    step > s.id ? 'bg-accent border-accent text-white' : 'bg-white border-ivory text-primary/30'
                  }`}>
                    {step > s.id ? <Check size={20} /> : <span className="font-bold">{s.id}</span>}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${step === s.id ? 'text-primary' : 'text-primary/40'}`}>{s.name}</span>
                </div>
              ))}
            </div>

            {/* Live Summary */}
            <div className="bg-white p-8 rounded-3xl border border-ivory shadow-sm overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full" />
              <h3 className="text-lg font-bold text-charcoal mb-6 border-b border-ivory pb-4">Intake Summary</h3>
              <div className="space-y-4 text-xs font-medium">
                <div className="flex justify-between items-start">
                  <span className="text-primary/50 uppercase text-[10px] font-bold tracking-widest">Service</span>
                  <span className="text-primary text-right max-w-[60%]">{formData.service || '—'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-primary/50 uppercase text-[10px] font-bold tracking-widest">Type</span>
                  <span className="text-primary">{formData.type || '—'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-primary/50 uppercase text-[10px] font-bold tracking-widest">Format</span>
                  <span className="text-primary">{formData.format || '—'}</span>
                </div>
                <div className="flex justify-between pt-6 border-t border-ivory items-center">
                  <span className="text-charcoal font-bold uppercase text-[10px] tracking-widest">Total Investment</span>
                  <span className="text-xl font-bold text-charcoal tracking-tighter">{formData.price || '—'}</span>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="mt-10 flex flex-col space-y-4">
              <a href="https://wa.me/2348099997025" className="flex items-center space-x-4 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-accent transition-all group">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"><MessageCircle size={18} /></div>
                <span>Chat with Clinical Support</span>
              </a>
              <a href="tel:08099997025" className="flex items-center space-x-4 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-accent transition-all group">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"><Phone size={18} /></div>
                <span>Call +234 809 999 7025</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Main Area */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl p-10 md:p-16 shadow-sm border border-ivory min-h-175 flex flex-col relative overflow-hidden">
            
            {!isSuccess ? (
              <>
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 w-full h-2 bg-ivory">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(step / 4) * 100}%` }}
                    className="h-full bg-accent"
                  />
                </div>

                <div className="grow">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <div className="bg-accent/5 p-8 rounded-3xl border border-accent/10 mb-12 flex flex-col md:flex-row items-center gap-8">
                          <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-3xl shadow-xl border border-ivory shrink-0">🕊️</div>
                          <div>
                            <h3 className="text-xl font-bold text-charcoal mb-2">Free 10-Minute Clinical Consultation</h3>
                            <p className="text-sm text-primary font-medium mb-6">Not sure which faculty is right for your current situation? Let's have a quick clinical chat to find the best fit.</p>
                            <a 
                              href="https://wa.me/2348099997025?text=Hi%2C%20I'd%20like%20to%20book%20a%20free%2010-minute%20consultation" 
                              className="inline-flex bg-primary text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-all shadow-lg"
                            >
                              Book via WhatsApp — It's Free
                            </a>
                          </div>
                        </div>

                        <div className="text-center text-[10px] font-bold text-primary/30 uppercase tracking-[0.4em] mb-12">OR SELECT A SPECIALIZED PROGRAM</div>

                        <div className="space-y-6">
                          {faculties.map((f, i) => (
                            <div key={i} className="border border-ivory rounded-3xl overflow-hidden bg-cream">
                              <div className="bg-white px-8 py-4 text-[10px] font-bold text-charcoal uppercase tracking-widest border-b border-ivory">
                                {f.name} Faculty
                              </div>
                              <div className="p-4 space-y-3">
                                {f.services.map((s, si) => (
                                  <label key={si} className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                                    formData.service === s.name ? 'border-primary bg-white shadow-xl scale-[1.02]' : 'border-transparent bg-transparent hover:bg-white/50'
                                  }`}>
                                    <div className="flex items-center space-x-6">
                                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${formData.service === s.name ? 'border-primary bg-primary' : 'border-ivory'}`}>
                                        {formData.service === s.name && <Check size={12} className="text-white" />}
                                        <input 
                                          type="radio" 
                                          name="service" 
                                          className="hidden"
                                          checked={formData.service === s.name}
                                          onChange={() => setFormData({ ...formData, service: s.name, price: s.price })}
                                        />
                                      </div>
                                      <div>
                                        <div className="text-base font-bold text-charcoal">{s.name}</div>
                                        <div className="text-[10px] font-bold text-primary/50 uppercase tracking-widest">{s.duration}</div>
                                      </div>
                                    </div>
                                    <div className="text-lg font-bold text-charcoal tracking-tighter">{s.price}</div>
                                  </label>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-16"
                      >
                        <div>
                          <h3 className="text-2xl font-bold text-charcoal mb-8 tracking-tight">Select Session Type</h3>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            {[
                              { id: '1-on-1', label: '1-on-1', icon: '🧍' },
                              { id: 'couples', label: 'Couples', icon: '👫' },
                              { id: 'group', label: 'Group', icon: '👥' },
                              { id: 'self-paced', label: 'Self-Paced', icon: '📱' }
                            ].map((t) => (
                              <button
                                key={t.id}
                                onClick={() => setFormData({ ...formData, type: t.label })}
                                className={`p-8 rounded-3xl border-2 transition-all flex flex-col items-center text-center relative ${
                                  formData.type === t.label ? 'border-primary bg-primary/5 shadow-xl scale-105' : 'border-ivory hover:border-primary/30'
                                }`}
                              >
                                <span className="text-4xl mb-6">{t.icon}</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">{t.label}</span>
                                {formData.type === t.label && <div className="absolute top-4 right-4 bg-primary text-white rounded-full p-1.5 shadow-lg"><Check size={14} /></div>}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-2xl font-bold text-charcoal mb-8 tracking-tight">Preferred Format</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                              { id: 'virtual', label: 'Virtual/Online', icon: <Monitor size={28} /> },
                              { id: 'in-person', label: 'In-Person (Lagos)', icon: <MapPin size={28} /> }
                            ].map((f) => (
                              <button
                                key={f.id}
                                onClick={() => setFormData({ ...formData, format: f.label })}
                                className={`p-8 rounded-3xl border-2 transition-all flex items-center space-x-8 relative ${
                                  formData.format === f.label ? 'border-primary bg-primary/5 shadow-xl scale-[1.02]' : 'border-ivory hover:border-primary/30'
                                }`}
                              >
                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-accent shadow-sm border border-ivory">{f.icon}</div>
                                <span className="text-lg font-bold text-charcoal">{f.label}</span>
                                {formData.format === f.label && <div className="absolute top-4 right-4 bg-primary text-white rounded-full p-1.5 shadow-lg"><Check size={14} /></div>}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                        <h3 className="text-2xl font-bold text-charcoal mb-4 tracking-tight">Your Clinical Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/50">First Name *</label>
                            <input 
                              type="text" 
                              value={formData.firstName}
                              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                              className="w-full border-b-2 border-ivory py-4 text-base font-bold text-charcoal focus:outline-none focus:border-primary transition-all bg-transparent"
                              placeholder="e.g. Tobiloba"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/50">Last Name</label>
                            <input 
                              type="text" 
                              value={formData.lastName}
                              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                              className="w-full border-b-2 border-ivory py-4 text-base font-bold text-charcoal focus:outline-none focus:border-primary transition-all bg-transparent"
                              placeholder="e.g. GraceMade"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/50">Email Address *</label>
                            <input 
                              type="email" 
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full border-b-2 border-ivory py-4 text-base font-bold text-charcoal focus:outline-none focus:border-primary transition-all bg-transparent"
                              placeholder="hello@example.com"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/50">Phone Number *</label>
                            <input 
                              type="tel" 
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full border-b-2 border-ivory py-4 text-base font-bold text-charcoal focus:outline-none focus:border-primary transition-all bg-transparent"
                              placeholder="+234 ..."
                            />
                          </div>
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/50">Tell us a bit about your current situation</label>
                          <textarea 
                            rows={4}
                            value={formData.situation}
                            onChange={(e) => setFormData({ ...formData, situation: e.target.value })}
                            className="w-full border-2 border-ivory rounded-2xl p-6 text-base font-medium text-primary focus:outline-none focus:border-primary transition-all bg-cream"
                            placeholder="Briefly describe what you're hoping to achieve..."
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-12"
                      >
                        <h3 className="text-2xl font-bold text-charcoal mb-4 tracking-tight">Review & Finalize</h3>
                        
                        <div className="bg-cream p-10 rounded-3xl border border-ivory grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div>
                            <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-2">Selected Service</p>
                            <p className="text-xl font-bold text-charcoal leading-tight">{formData.service}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-2">Total Investment</p>
                            <p className="text-2xl font-bold text-accent tracking-tighter">{formData.price}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-2">Session Details</p>
                            <p className="text-lg font-bold text-charcoal">{formData.format} • {formData.type}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-2">Client Contact</p>
                            <p className="text-lg font-bold text-charcoal">{formData.firstName} • {formData.phone}</p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-bold text-charcoal mb-8 tracking-tight">Select Payment Method</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                              { id: 'paystack', label: 'Paystack Secure', sub: 'Card, Bank, USSD', recommended: true, badge: 'Live' },
                              { id: 'whatsapp', label: 'Complete via WhatsApp', sub: 'Direct clinical arrangement' },
                              { id: 'transfer', label: 'Bank Transfer', sub: 'Details sent to your email' }
                            ].map((m) => (
                              <button
                                key={m.id}
                                onClick={() => setFormData({ ...formData, paymentMethod: m.id })}
                                className={`p-6 rounded-3xl border-2 text-left transition-all relative ${
                                  formData.paymentMethod === m.id ? 'border-primary bg-primary/5 shadow-xl scale-105' : 'border-ivory hover:border-primary/30'
                                }`}
                              >
                                {m.recommended && <span className="absolute -top-3 -right-3 bg-accent text-white text-[8px] px-3 py-1 rounded-full uppercase font-bold tracking-widest shadow-lg">Recommended</span>}
                                {m.badge && <span className="absolute top-3 left-3 bg-green-600 text-white text-[8px] px-2 py-1 rounded-full uppercase font-bold tracking-wide">{m.badge}</span>}
                                <p className="text-lg font-bold text-charcoal mb-1">{m.label}</p>
                                <p className="text-xs text-primary font-medium">{m.sub}</p>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 p-6 bg-accent/5 rounded-2xl border border-accent/10">
                          <ShieldCheck size={24} className="text-accent shrink-0" />
                          <span className="text-xs font-medium text-primary">Your clinical data is protected by strict confidentiality protocols and secure encryption.</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-16 flex justify-between items-center pt-10 border-t border-ivory">
                  {step > 1 ? (
                    <button 
                      onClick={() => setStep(step - 1)}
                      className="flex items-center space-x-3 text-primary font-bold text-[10px] uppercase tracking-widest hover:text-accent transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl border-2 border-ivory flex items-center justify-center"><ChevronLeft size={20} /></div>
                      <span>Back</span>
                    </button>
                  ) : <div />}
                  
                  <button 
                    onClick={handleNext}
                    className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-accent transition-all shadow-xl hover:-translate-y-1"
                  >
                    <span>{step === 4 ? 'Confirm & Secure Session' : 'Continue to Next Step'}</span>
                    <ChevronRight size={20} />
                  </button>
                </div>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grow flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-24 h-24 bg-accent/10 rounded-3xl flex items-center justify-center text-5xl mb-10 shadow-inner border border-accent/20">🎉</div>
                <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-6 tracking-tighter">Intake Received!</h2>
                <p className="text-lg text-primary font-medium max-w-lg mb-12 leading-relaxed">
                  Thank you for choosing GraceMade Institute. Our clinical team has received your request and will reach out within 24 hours to finalize your session.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="https://wa.me/2348099997025" className="btn-primary px-10">Message us on WhatsApp</a>
                  <button onClick={() => window.location.href = '/'} className="btn-outline px-10">Back to Home</button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
