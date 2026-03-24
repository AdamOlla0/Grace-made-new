import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronRight, ChevronLeft, Send, Sparkles } from 'lucide-react';
import { AssessmentData } from '../data/assessments';

interface Props {
  data: AssessmentData;
  onComplete: (results: any) => void;
}

export const AssessmentForm: React.FC<Props> = ({ data, onComplete }) => {
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [currentStep, setCurrentStep] = useState(0);
  const questionsPerPage = 5;
  const totalPages = Math.ceil(data.questions.length / questionsPerPage);

  const handleAnswer = (questionId: number, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const isPageComplete = () => {
    const start = currentStep * questionsPerPage;
    const end = Math.min(start + questionsPerPage, data.questions.length);
    for (let i = start; i < end; i++) {
      if (answers[data.questions[i].id] === undefined) return false;
    }
    return true;
  };

  const handleSubmit = () => {
    onComplete(answers);
  };

  const renderInput = (questionId: number) => {
    if (data.type === 'yes-no') {
      return (
        <div className="flex gap-4 mt-4">
          {['Yes', 'No'].map(option => (
            <button
              key={option}
              onClick={() => handleAnswer(questionId, option)}
              className={`px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all border-2 ${
                answers[questionId] === option 
                  ? 'bg-primary border-primary text-white shadow-lg' 
                  : 'bg-white border-ivory text-primary hover:border-primary/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      );
    }

    if (data.type === 'agree-disagree') {
      return (
        <div className="flex gap-4 mt-4">
          {['Agree', 'Disagree'].map(option => (
            <button
              key={option}
              onClick={() => handleAnswer(questionId, option)}
              className={`px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all border-2 ${
                answers[questionId] === option 
                  ? 'bg-accent border-accent text-white shadow-lg' 
                  : 'bg-white border-ivory text-primary hover:border-accent/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      );
    }

    if (data.type === 'rating-10') {
      return (
        <div className="flex flex-wrap gap-2 mt-4">
          {Array.from({ length: 11 }).map((_, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(questionId, i)}
              className={`w-10 h-10 rounded-lg font-bold text-xs transition-all border-2 flex items-center justify-center ${
                answers[questionId] === i 
                  ? 'bg-primary border-primary text-white shadow-md' 
                  : 'bg-white border-ivory text-primary hover:border-primary/30'
              }`}
            >
              {i}
            </button>
          ))}
          <div className="w-full flex justify-between text-[10px] font-bold text-primary/40 uppercase tracking-widest mt-1">
            <span>Least Describes Me</span>
            <span>Most Describes Me</span>
          </div>
        </div>
      );
    }

    return null;
  };

  const start = currentStep * questionsPerPage;
  const end = Math.min(start + questionsPerPage, data.questions.length);
  const visibleQuestions = data.questions.slice(start, end);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
            <Sparkles size={20} />
          </div>
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Clinical Assessment</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4 tracking-tighter">{data.title}</h2>
        <p className="text-sm text-primary font-medium leading-relaxed bg-cream/50 p-6 rounded-2xl border border-ivory italic">
          {data.instruction}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between text-[10px] font-bold text-primary/40 uppercase tracking-widest mb-3">
          <span>Progress</span>
          <span>{Math.round((Object.keys(answers).length / data.questions.length) * 100)}% Complete</span>
        </div>
        <div className="h-2 bg-ivory rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(Object.keys(answers).length / data.questions.length) * 100}%` }}
            className="h-full bg-primary"
          />
        </div>
      </div>

      <div className="space-y-12">
        {visibleQuestions.map((q, i) => (
          <motion.div 
            key={q.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white rounded-3xl border border-ivory shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-6">
              <span className="w-8 h-8 rounded-lg bg-primary/5 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                {q.id}
              </span>
              <div className="grow">
                <p className="text-lg font-bold text-charcoal leading-tight mb-2">{q.text}</p>
                {renderInput(q.id)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 flex justify-between items-center pt-10 border-t border-ivory">
        <button 
          onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
          disabled={currentStep === 0}
          className={`flex items-center space-x-3 text-primary font-bold text-[10px] uppercase tracking-widest transition-all ${
            currentStep === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:text-accent'
          }`}
        >
          <div className="w-10 h-10 rounded-xl border-2 border-ivory flex items-center justify-center"><ChevronLeft size={20} /></div>
          <span>Previous</span>
        </button>

        {currentStep < totalPages - 1 ? (
          <button 
            onClick={() => setCurrentStep(prev => prev + 1)}
            disabled={!isPageComplete()}
            className={`bg-primary text-white px-8 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl ${
              !isPageComplete() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-accent hover:-translate-y-1'
            }`}
          >
            <span>Next Questions</span>
            <ChevronRight size={20} />
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            disabled={!isPageComplete()}
            className={`bg-accent text-white px-8 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl ${
              !isPageComplete() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary hover:-translate-y-1'
            }`}
          >
            <span>Submit Assessment</span>
            <Send size={20} />
          </button>
        )}
      </div>
    </div>
  );
};
