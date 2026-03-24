import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, CheckCircle, Clock, Shield, ChevronRight, X, Sparkles, Target, Brain, RefreshCw, Download, Share2, AlertCircle } from 'lucide-react';
import { AssessmentForm } from '../components/AssessmentForm';
import { assessmentData } from '../data/assessments';

const Assessments = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null);
  const [modalStep, setModalStep] = useState(1);
  const [isTakingAssessment, setIsTakingAssessment] = useState(false);
  const [activeAssessmentData, setActiveAssessmentData] = useState<any>(null);
  const [assessmentResults, setAssessmentResults] = useState<any>(null);
  const [showAdvisory, setShowAdvisory] = useState(false);
  const [advisoryMessage, setAdvisoryMessage] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    selectedPaymentMethod: ''
  });

  const PAYSTACK_PUBLIC_KEY = 'pk_live_1a93e378a25def7ee6e56920a9610c01354e58d0';

  useEffect(() => {
    if (!(window as any).PaystackPop) {
      const script = document.createElement('script');
      script.src = 'https://js.paystack.co/v1/inline.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const assessments = {
    free: [
      { title: 'EQ Assessment', desc: 'Measure your emotional intelligence and awareness.', link: 'https://forms.gle/cUWe5xKLMEBf8hV86' },
      { title: 'Attachment Style', desc: 'Understand your relational patterns and security.', link: 'https://forms.gle/cUWe5xKLMEBf8hV86' }
    ],
    paid: [
      { 
        id: 'personality-discovery',
        title: 'Personality Profiling', 
        price: '₦10,000', 
        desc: 'Using DISC, Enneagram, and NLP to map your core personality.',
        includes: ['Core motivation analysis', 'Communication style map', 'Strengths & blindspots', '24hr delivery']
      },
      { 
        id: 'marital-assessment',
        title: 'Marital Assessment', 
        price: '₦30,000', 
        debriefPrice: '₦60,000',
        desc: 'A health check for your relationship dynamics and intimacy.',
        includes: ['Conflict pattern analysis', 'Intimacy health score', 'Communication audit', 'Optional expert debrief']
      },
      { 
        id: 'belief-assessment',
        title: 'Premarital Assessment', 
        price: '₦30,000', 
        debriefPrice: '₦60,000',
        desc: 'Essential evaluation for couples preparing for marriage.',
        includes: ['Compatibility mapping', 'Value alignment check', 'Future conflict forecast', 'Optional expert debrief']
      },
      { 
        id: 'love-language',
        title: 'Love Language Effectiveness', 
        price: '₦10,000', 
        desc: 'Measure how effectively you and your partner communicate love.',
        includes: ['Primary language identification', 'Effectiveness score', 'Improvement roadmap', '24hr delivery']
      }
    ]
  };

  const openPurchase = (assessment: any) => {
    setSelectedAssessment(assessment);
    setModalStep(1);
    setFormData({ firstName: '', lastName: '', email: '', phone: '', selectedPaymentMethod: '' });
    setIsModalOpen(true);
  };

  const handlePaymentMethodSelect = (method: string) => {
    if (method === 'Paystack Secure') {
      setFormData({ ...formData, selectedPaymentMethod: method });
      // Trigger Paystack - only advance to step 3 on successful payment
      initializePaystackPayment();
    } else {
      setAdvisoryMessage(`${method} is currently not wired with our system. Please use Paystack Secure to complete your payment. It's quick, secure, and supports multiple payment options (Card, Bank Transfer, USSD).`);
      setShowAdvisory(true);
    }
  };

  const initializePaystackPayment = () => {
    if (!(window as any).PaystackPop) {
      return alert('Payment gateway is not loaded yet. Please try again in a moment.');
    }

    const normalizedAmount = selectedAssessment.price
      .replace(/[^0-9]/g, '')
      .trim();

    const amountKobo = Number(normalizedAmount) > 0 ? Number(normalizedAmount) * 100 : 100000;
    const handler = (window as any).PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: formData.email || 'client@gracemade.com',
      amount: amountKobo,
      currency: 'NGN',
      ref: `GM-${Date.now()}`,
      metadata: {
        custom_fields: [
          { display_name: 'Full Name', variable_name: 'full_name', value: `${formData.firstName} ${formData.lastName}` },
          { display_name: 'Assessment', variable_name: 'assessment', value: selectedAssessment.title }
        ]
      },
      callback(response: any) {
        // Only advance to success screen after successful payment
        setModalStep(3);
      },
      onClose() {
        // User closed the dialog without completing payment - stay on payment selection
        return;
      }
    });

    handler.openIframe();
  };

  const startAssessment = () => {
    const data = assessmentData[selectedAssessment.id];
    if (data) {
      setActiveAssessmentData(data);
      setIsTakingAssessment(true);
      setIsModalOpen(false);
    } else {
      alert('Assessment form coming soon! Please contact support.');
    }
  };

  const handleAssessmentComplete = (answers: any) => {
    setAssessmentResults(answers);
    setIsTakingAssessment(false);
  };

  if (isTakingAssessment && activeAssessmentData) {
    return (
      <div className="bg-cream min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-360 mx-auto">
          <button 
            onClick={() => setIsTakingAssessment(false)}
            className="mb-12 flex items-center gap-3 text-primary/40 font-bold uppercase tracking-widest text-[10px] hover:text-primary transition-all"
          >
            <X size={16} /> Cancel Assessment
          </button>
          <AssessmentForm data={activeAssessmentData} onComplete={handleAssessmentComplete} />
        </div>
      </div>
    );
  }

  if (assessmentResults) {
    return (
      <div className="bg-cream min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-24 h-24 bg-accent/10 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-10 shadow-inner border border-accent/20">📊</div>
          <h2 className="text-4xl md:text-6xl font-bold text-charcoal mb-6 tracking-tighter">Assessment Complete!</h2>
          <p className="text-lg text-primary font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
            Your responses have been securely transmitted to our clinical team. A detailed analysis and personalized roadmap will be sent to your email within 24 hours.
          </p>
          
          <div className="bg-white p-6 md:p-10 rounded-3xl border border-ivory shadow-xl mb-12 text-left">
            <h3 className="text-xl font-bold text-charcoal mb-8 border-b border-ivory pb-4">Submission Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-sm">
              <div>
                <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-1">Assessment</p>
                <p className="font-bold text-charcoal">{activeAssessmentData?.title}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-1">Status</p>
                <p className="font-bold text-accent">Pending Clinical Review</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-1">Questions Answered</p>
                <p className="font-bold text-charcoal">{Object.keys(assessmentResults).length}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mb-1">Reference ID</p>
                <p className="font-bold text-charcoal">GM-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <button onClick={() => setAssessmentResults(null)} className="btn-primary px-10">Back to Assessments</button>
            <button className="btn-outline px-10 flex items-center gap-3">
              <Download size={18} /> Download Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary rounded-bl-[6rem] opacity-5 hidden lg:block" />
        <div className="max-w-360 mx-auto relative z-10">
          <div className="max-w-4xl">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Discovery Tools</span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-8 tracking-tighter leading-[1.1]">
              Know Yourself. <span className="text-accent">Grow Yourself.</span>
            </h1>
            <p className="text-lg text-primary font-medium mb-10 leading-relaxed max-w-2xl">
              Our specialized clinical assessments provide the data needed to create a personalized roadmap for your healing and transformation.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding px-6 bg-cream">
        <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">The Process</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal mb-10 tracking-tighter leading-[1.1]">Why Assessments Matter</h2>
            <div className="space-y-8 text-primary font-medium leading-relaxed text-base">
              <p>You cannot transform what you do not understand. Our assessments strip away the guesswork, providing objective insights into your emotional patterns, personality, and relational health.</p>
              <p>Each report is analyzed by our experts to ensure you receive not just data, but a clear path forward for behavioral transformation.</p>
            </div>
          </div>
          <div className="reveal space-y-4">
            {[
              { text: 'Choose your assessment tool', icon: <Target /> },
              { text: 'Complete the comprehensive form', icon: <FileText /> },
              { text: 'Our experts analyze your responses', icon: <Brain /> },
              { text: 'Receive your report via email within 24hrs', icon: <Clock /> },
              { text: 'Optional: Book a debrief session', icon: <RefreshCw /> }
            ].map((step, i) => (
              <div key={i} className="flex items-center space-x-6 p-6 bg-white rounded-3xl border border-ivory shadow-sm group hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold shrink-0 group-hover:bg-accent transition-colors">{i + 1}</div>
                <span className="text-base font-bold text-charcoal">{step.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Assessments */}
      <section className="section-padding px-6 bg-white">
        <div className="max-w-360 mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Foundational Tools</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal tracking-tighter">Start for Free</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {assessments.free.map((a, i) => (
              <div key={i} className="reveal bg-cream p-8 md:p-10 rounded-3xl border border-ivory hover:shadow-2xl transition-all group relative overflow-hidden hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full" />
                <div className="flex justify-between items-start mb-8">
                  <h3 className="text-2xl font-bold text-charcoal leading-tight">{a.title}</h3>
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">Free</span>
                </div>
                <p className="text-primary font-medium mb-10 leading-relaxed text-base">{a.desc}</p>
                <a href={a.link} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-3">
                  Take Assessment <ChevronRight size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paid Assessments */}
      <section className="section-padding px-6 bg-cream">
        <div className="max-w-360 mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">In-Depth Analysis</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal tracking-tighter">Clinical Reports</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {assessments.paid.map((a, i) => (
              <div key={i} className="reveal bg-white p-8 md:p-10 rounded-3xl border border-ivory flex flex-col shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="mb-8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">Expert Analysis</span>
                  <h3 className="text-2xl font-bold text-charcoal mt-2 leading-tight">{a.title}</h3>
                </div>
                <p className="text-primary font-medium mb-8 leading-relaxed text-sm">{a.desc}</p>
                <div className="bg-cream p-6 rounded-2xl mb-10 grow border border-ivory">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-6">Report Includes:</p>
                  <ul className="space-y-4">
                    {a.includes.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-3 text-xs font-medium text-primary">
                        <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between mb-10">
                  <span className="text-2xl font-bold text-charcoal tracking-tighter">{a.price}</span>
                  <div className="flex items-center text-[10px] font-bold uppercase tracking-widest text-primary/40">
                    <Clock size={14} className="mr-2" /> 24hr Delivery
                  </div>
                </div>
                <div className="space-y-4">
                  <button onClick={() => openPurchase(a)} className="w-full btn-primary">Get My Report</button>
                  {a.debriefPrice && (
                    <button onClick={() => openPurchase({ ...a, price: a.debriefPrice, isDebrief: true })} className="w-full btn-outline">
                      + Debrief Session ({a.debriefPrice})
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purchase Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-charcoal/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="bg-white w-full max-w-xl rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-10 right-10 text-primary/30 hover:text-primary transition-colors"
              >
                <X size={32} />
              </button>

              <div className="p-10 md:p-16">
                <div className="mb-12">
                  <span className="text-accent font-bold text-[10px] uppercase tracking-[0.3em]">Step {modalStep} of 3</span>
                  <h3 className="text-3xl font-bold text-charcoal mt-2 tracking-tighter leading-tight">Get Your {selectedAssessment?.title}</h3>
                </div>

                {modalStep === 1 && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-primary/40">First Name</label>
                        <input 
                          type="text" 
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className="w-full border-b-2 border-ivory py-3 text-base font-bold text-charcoal focus:outline-none focus:border-primary bg-transparent" 
                          placeholder="e.g. Tobiloba" 
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-primary/40">Last Name</label>
                        <input 
                          type="text" 
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className="w-full border-b-2 border-ivory py-3 text-base font-bold text-charcoal focus:outline-none focus:border-primary bg-transparent" 
                          placeholder="e.g. GraceMade" 
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-primary/40">Email (Report Delivery)</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full border-b-2 border-ivory py-3 text-base font-bold text-charcoal focus:outline-none focus:border-primary bg-transparent" 
                        placeholder="hello@example.com" 
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-primary/40">Phone Number</label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full border-b-2 border-ivory py-3 text-base font-bold text-charcoal focus:outline-none focus:border-primary bg-transparent" 
                        placeholder="+234 ..." 
                      />
                    </div>
                    <button 
                      onClick={() => {
                        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
                          alert('Please fill in all required details');
                          return;
                        }
                        setModalStep(2);
                      }} 
                      className="w-full btn-primary mt-6"
                    >
                      Continue to Payment
                    </button>
                  </div>
                )}

                {modalStep === 2 && (
                  <div className="space-y-8">
                    <div className="bg-cream p-8 rounded-3xl border border-ivory flex justify-between items-center mb-10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Total Investment</span>
                      <span className="text-2xl font-bold text-charcoal tracking-tighter">{selectedAssessment?.price}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-charcoal mb-6">Select Payment Method</h4>
                      <div className="grid grid-cols-1 gap-4">
                        {[
                          { id: 'paystack', label: 'Paystack Secure', sub: 'Card, Bank, USSD', recommended: true, badge: 'Live & Recommended' },
                          { id: 'flutterwave', label: 'Flutterwave', sub: 'Coming Soon', recommended: false },
                          { id: 'transfer', label: 'Bank Transfer', sub: 'Not Available', recommended: false },
                          { id: 'whatsapp', label: 'WhatsApp Clinical', sub: 'Contact Support', recommended: false }
                        ].map((m) => (
                          <button 
                            key={m.id}
                            onClick={() => handlePaymentMethodSelect(m.label)}
                            className={`p-6 rounded-2xl border-2 transition-all flex justify-between items-center group ${
                              m.recommended 
                                ? 'border-accent bg-accent/5 shadow-lg hover:shadow-xl hover:scale-105' 
                                : 'border-ivory bg-cream hover:border-primary/30 opacity-60'
                            }`}
                          >
                            <div className="text-left flex-1">
                              <span className="text-base font-bold text-charcoal block">{m.label}</span>
                              <span className="text-xs text-primary/50 font-medium">{m.sub}</span>
                            </div>
                            {m.badge && <span className={`px-3 py-1 rounded-full text-[9px] font-bold tracking-widest ${m.recommended ? 'bg-accent text-white' : 'bg-primary/10 text-primary'}`}>{m.badge}</span>}
                            <ChevronRight size={20} className={`ml-4 ${m.recommended ? 'text-accent' : 'text-primary/30'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <button onClick={() => setModalStep(1)} className="w-full btn-outline mt-6">Back to Details</button>
                  </div>
                )}

                {modalStep === 3 && (
                  <div className="text-center py-10">
                    <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-10 shadow-inner border border-accent/20">💳</div>
                    <h4 className="text-3xl font-bold text-charcoal mb-6 tracking-tighter">Payment Successful!</h4>
                    <p className="text-base text-primary font-medium mb-12 leading-relaxed">Your payment has been confirmed. You can now proceed to take the clinical assessment directly on our platform, or we'll send the access link to your email.</p>
                    <button 
                      onClick={() => {
                        startAssessment();
                        setIsModalOpen(false);
                      }}
                      className="w-full btn-primary mb-6 flex items-center justify-center gap-3"
                    >
                      Start Assessment Now <ChevronRight size={18} />
                    </button>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30">
                      Access link sent to {formData.email}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Advisory Modal for Non-Paystack Methods */}
      <AnimatePresence>
        {showAdvisory && (
          <div className="fixed inset-0 z-110 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAdvisory(false)}
              className="absolute inset-0 bg-charcoal/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-10">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-8 mx-auto shadow-sm border-2 border-accent/20">
                  <AlertCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-6 text-center tracking-tighter">Payment Method Not Available</h3>
                <p className="text-base text-primary font-medium mb-10 leading-relaxed text-center">{advisoryMessage}</p>
                <div className="space-y-3">
                  <button 
                    onClick={() => setShowAdvisory(false)}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    Use Paystack <ChevronRight size={18} />
                  </button>
                  <button 
                    onClick={() => {setShowAdvisory(false); setIsModalOpen(false);}}
                    className="w-full btn-outline"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Assessments;
