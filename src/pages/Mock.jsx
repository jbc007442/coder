import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Terminal,
  Server,
  CheckCircle2,
  XCircle,
  Clock,
  Code2,
  RotateCcw,
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import axios from 'axios';


const API_URL = 'http://localhost:3001/examTypes';


const examUI = {
  node: {
    icon: <Terminal className="w-5 h-5" />,
    theme: 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5',
  },
  laravel: {
    icon: <Server className="w-5 h-5" />,
    theme: 'text-rose-500 border-rose-500/20 bg-rose-500/5',
  },
};

const durationToSeconds = (duration) => {
  if (!duration) return 0;

  // "15m", "30m", "45m"
  if (duration.endsWith('m')) {
    return parseInt(duration) * 60;
  }

  // fallback (seconds)
  return parseInt(duration) || 0;
};



const Mock = () => {
  const [step, setStep] = useState('selection'); // 'selection', 'quiz', 'result'
  const [selectedStack, setSelectedStack] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);
  const [examTypes, setExamTypes] = useState([]);

  


  useEffect(() => {
    const fetchExamTypes = async () => {
      try {
        const res = await axios.get(API_URL);
        setExamTypes(res.data);
      } catch (err) {
        toast.error('Failed to load exam types');
      }
    };

    fetchExamTypes();
  }, []);

  const activeExam = examTypes.find((e) => e.id === selectedStack);

  // Timer Logic
  useEffect(() => {
    if (step !== 'quiz' || timeLeft === null) return;

    if (timeLeft <= 0) {
      handleFinalSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [step, timeLeft]);



  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (!activeExam) return;

    setScore(0);
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsLocked(false);

    const seconds = durationToSeconds(activeExam.duration);
    setTimeLeft(seconds); // ✅ dynamic time

    setStep('quiz');
  };



  const handleOptionSelect = (idx) => {
    if (!activeExam) return;
    if (isLocked) return;

    setSelectedOption(idx);
    setIsLocked(true);

    if (idx === activeExam.questions[currentQuestion].correct) {
      setScore((prev) => prev + 1);
      toast.success('STDOUT: VALID_ANSWER - Correct logic detected');
    } else {
      toast.error('STDOUT: INVALID_ANSWER - Logical error in selection');
    }
  };

  const handleNext = () => {
    if (currentQuestion < activeExam.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption(null);
      setIsLocked(false);
    } else {
      handleFinalSubmit();
    }
  };

  const handleFinalSubmit = () => {
    setStep('result');
    toast.info('STDOUT: SESSION_COMPLETE - Generating report');
  };

  // Result View
  if (step === 'result') {
    if (!activeExam) return null;

    const percentage = Math.round((score / activeExam.questions.length) * 100);

    return (
      <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center p-6 font-mono">
        <div className="max-w-md w-full bg-white border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 text-center">
          <div className="flex justify-center mb-6">
            <div
              className={`p-4 rounded-full border-2 ${
                percentage >= 70
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-600'
                  : 'bg-red-50 border-red-500 text-red-600'
              }`}
            >
              {percentage >= 70 ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
            </div>
          </div>
          <h2 className="text-2xl font-black mb-2 uppercase tracking-tighter">Assessment_Report</h2>
          <div className="bg-slate-50 py-4 rounded-xl border border-slate-200 mb-6">
            <p className="text-4xl font-black text-slate-900">{percentage}%</p>
            <p className="text-xs font-bold text-slate-400 uppercase">Final_Accuracy_Score</p>
          </div>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            Session completed for{' '}
            <span className="text-slate-900 font-bold">{activeExam.name}</span>. Points awarded:{' '}
            {score}/{activeExam.questions.length}.
          </p>
          <Button
            onClick={() => {
              setStep('selection');
              setSelectedStack(null);
              setTimeLeft(null);
            }}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white h-14 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} /> RESTART_TERMINAL()
          </Button>
        </div>
      </div>
    );
  }

  // Quiz View
  if (step === 'quiz') {
    if (!activeExam || !activeExam.questions?.length) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Loading exam...</p>
        </div>
      );
    }

    const currentQ = activeExam.questions[currentQuestion];
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8 font-mono">
        <Toaster position="top-center" richColors />
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6 bg-slate-900 text-white p-4 rounded-t-2xl border-b-4 border-slate-800">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="text-[10px] uppercase tracking-widest font-bold opacity-50 italic">
              Terminal: {activeExam.name}
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1 text-blue-400 font-bold">
                <Clock className="w-3 h-3" /> {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-b-2xl shadow-2xl p-6 sm:p-10">
            <div className="mb-10">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-bold mb-4">
                <span className="bg-blue-100 px-2 py-0.5 rounded">STATUS: RUNNING</span>
                <span className="text-slate-400">
                  PTR: {currentQuestion + 1}/{activeExam.questions.length}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                <span className="text-blue-500 mr-2">{'>'}</span>
                {currentQ.q}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-10">
              {currentQ.options.map((option, idx) => {
                let statusStyle =
                  'border-slate-100 bg-slate-50 hover:border-slate-300 text-slate-600';
                if (isLocked) {
                  if (idx === currentQ.correct) {
                    statusStyle =
                      'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-[4px_4px_0px_0px_rgba(16,185,129,1)]';
                  } else if (selectedOption === idx) {
                    statusStyle =
                      'border-red-500 bg-red-50 text-red-700 shadow-[4px_4px_0px_0px_rgba(239,68,68,1)]';
                  }
                } else if (selectedOption === idx) {
                  statusStyle = 'border-slate-900 bg-slate-900 text-white';
                }

                return (
                  <button
                    key={idx}
                    disabled={isLocked}
                    onClick={() => handleOptionSelect(idx)}
                    className={`group flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left ${statusStyle} ${
                      isLocked ? 'cursor-default' : 'hover:translate-x-1'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`text-xs font-bold ${
                          selectedOption === idx ? 'text-blue-400' : 'text-slate-400'
                        }`}
                      >
                        [0{idx}]
                      </span>
                      <span className="text-sm font-bold tracking-tight">{option}</span>
                    </span>
                    {isLocked && idx === currentQ.correct && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    )}
                    {isLocked && selectedOption === idx && idx !== currentQ.correct && (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setStep('selection');
                  setSelectedStack(null);
                  setTimeLeft(null);
                }}
                className="px-6 py-4 border-2 border-slate-200 rounded-xl font-bold text-xs hover:bg-red-50 hover:text-red-600 transition-all"
              >
                ABORT()
              </button>
              <Button
                onClick={handleNext}
                disabled={!isLocked}
                className="flex-1 py-7 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-[4px_4px_0px_0px_rgba(30,58,138,1)] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50"
              >
                {currentQuestion === activeExam.questions.length - 1
                  ? 'FINALIZE_SUBMISSION'
                  : 'NEXT_POINTER >>'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Selection View
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-mono selection:bg-blue-100">
      <main className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="mb-16 border-l-4 border-slate-900 pl-6">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-widest mb-2">
            <Code2 className="w-4 h-4" /> root@interview_portal:~#
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tighter">
            ./mock_interview <span className="text-blue-600">--select-stack</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mb-16">
          {examTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedStack(type.id)}
              className={`relative p-8 rounded-2xl border-2 transition-all text-left group ${
                selectedStack === type.id
                  ? 'border-slate-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -translate-x-1 -translate-y-1'
                  : 'border-slate-200 bg-white hover:border-slate-400'
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div
                  className={`p-3 rounded-lg border-2 ${
                    examUI[type.id]?.theme || 'border-slate-200'
                  }`}
                >
                  {examUI[type.id]?.icon}
                </div>

                <span className="text-[10px] font-bold text-slate-400 tracking-widest">
                  {type.duration}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{type.name}</h3>
            </button>
          ))}
        </div>

        <Button
          onClick={handleStart}
          disabled={!selectedStack}
          className="px-10 py-8 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-lg shadow-[6px_6px_0px_0px_rgba(59,130,246,1)] disabled:opacity-20 transition-all active:translate-y-1"
        >
          EXECUTE_ASSESSMENT()
        </Button>
      </main>
    </div>
  );
};

export default Mock;
