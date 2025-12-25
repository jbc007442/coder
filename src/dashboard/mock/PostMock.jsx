import React, { useState } from 'react';
import axios from 'axios';
import { Terminal, Plus, Trash2, Send, ChevronRight, Hash, Code2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast, Toaster } from 'sonner';

const API_URL = 'http://localhost:3001/examTypes';

const PostMock = () => {
  const [examId, setExamId] = useState('');
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('45m');
  const [questions, setQuestions] = useState([{ q: '', options: ['', '', '', ''], correct: 0 }]);

  /* ---------------- QUESTION HANDLERS ---------------- */

  const addQuestion = () => {
    setQuestions([...questions, { q: '', options: ['', '', '', ''], correct: 0 }]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index, value) => {
    const updated = [...questions];
    updated[index].q = value;
    setQuestions(updated);
  };

  const updateOption = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const updateCorrect = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correct = Number(value);
    setQuestions(updated);
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!examId || !name) {
      toast.error('STDOUT: ERROR - Metadata missing');
      return;
    }

    const payload = { id: examId, name, duration, questions };

    try {
      await axios.post(API_URL, payload);
      toast.success('STDOUT: SUCCESS - Module deployed');
      setExamId('');
      setName('');
      setQuestions([{ q: '', options: ['', '', '', ''], correct: 0 }]);
    } catch {
      toast.error('STDOUT: FATAL - Deployment failed');
    }
  };

  return (
    <div className="min-h-screen bg-gauze py-12 px-6 font-mono selection:bg-emerald-100">
      <Toaster position="top-right" richColors />

      <div className="max-w-4xl mx-auto">
        {/* Header Header */}
        <div className="mb-10 border-l-4 border-slate-900 pl-6">
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-[0.3em] mb-2">
            <Code2 className="w-4 h-4" /> root@admin:~$ deploy_exam_v4
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
            Create_<span className="text-emerald-600 italic">Mock_Module</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* META DATA TERMINAL WINDOW */}
          <div className="relative group p-[2px] rounded-xl overflow-hidden shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]">
            <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#10b981_50%,transparent_55%,transparent_100%)] opacity-100"></div>

            <div className="relative bg-white rounded-xl border-2 border-slate-900 overflow-hidden">
              <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Metadata_Config
                </span>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-slate-700" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-400">
                    $ EXAM_ID
                  </Label>
                  <Input
                    placeholder="node / laravel"
                    value={examId}
                    onChange={(e) => setExamId(e.target.value)}
                    className="border-2 border-slate-100 focus:border-slate-900 rounded-none h-12 font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-400">
                    $ EXAM_NAME
                  </Label>
                  <Input
                    placeholder="Senior Architect"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border-2 border-slate-100 focus:border-slate-900 rounded-none h-12 font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-400">
                    $ DURATION
                  </Label>
                  <Input
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="border-2 border-slate-100 focus:border-slate-900 rounded-none h-12 font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-4 text-slate-400">
              <Hash className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">
                Question_Payload_Array
              </span>
              <div className="h-[1px] bg-slate-200 flex-1"></div>
            </div>

            {/* QUESTIONS */}
            {questions.map((q, qIndex) => (
              <div key={qIndex} className="relative group pl-8">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-200 group-hover:bg-emerald-500 transition-colors"></div>
                <div className="absolute left-[-4px] top-6 w-3 h-3 rounded-full bg-white border-2 border-slate-900"></div>

                <div className="bg-white border-2 border-slate-900 p-8 rounded-xl shadow-[6px_6px_0px_0px_rgba(16,185,129,1)]">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                      <Terminal size={18} className="text-emerald-500" />
                      <span className="font-black text-sm uppercase tracking-tighter">
                        PTR_0{qIndex + 1}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => removeQuestion(qIndex)}
                      className="h-8 text-[10px] font-bold text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={14} className="mr-2" /> DELETE_PTR
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <Input
                      placeholder="Enter question string..."
                      value={q.q}
                      onChange={(e) => updateQuestion(qIndex, e.target.value)}
                      className="border-b-2 border-t-0 border-x-0 border-slate-100 focus:border-emerald-500 rounded-none px-0 h-12 font-bold text-lg"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {q.options.map((opt, oIndex) => (
                        <div
                          key={oIndex}
                          className="flex items-center gap-3 bg-slate-50 p-2 border border-slate-100"
                        >
                          <span className="text-[10px] font-bold text-slate-300">[{oIndex}]</span>
                          <input
                            placeholder={`Option ${oIndex + 1}`}
                            value={opt}
                            onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                            className="bg-transparent outline-none w-full text-sm font-bold"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-dashed border-slate-100">
                      <Label className="text-[10px] font-black uppercase text-slate-400">
                        Correct_Index:
                      </Label>
                      <input
                        type="number"
                        min="0"
                        max="3"
                        value={q.correct}
                        onChange={(e) => updateCorrect(qIndex, e.target.value)}
                        className="w-16 h-10 border-2 border-slate-900 bg-white text-center font-bold"
                      />
                      <span className="text-[10px] text-slate-400 italic font-medium">
                        (Range: 0 - 3)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t-2 border-slate-900">
            <Button
              type="button"
              variant="outline"
              onClick={addQuestion}
              className="flex-1 h-16 border-2 border-slate-900 rounded-none font-black text-xs uppercase tracking-widest hover:bg-slate-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
            >
              <Plus className="mr-2 w-4 h-4" /> APPEND_NEW_QUESTION()
            </Button>

            <Button
              type="submit"
              className="flex-1 h-16 bg-slate-900 hover:bg-emerald-600 text-white rounded-none font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(16,185,129,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
            >
              <Send className="mr-2 w-4 h-4" /> DEPLOY_MODULE.EXE
            </Button>
          </div>

          <div className="flex justify-center items-center gap-2 text-slate-300 py-6">
            <ShieldCheck size={14} />
            <span className="text-[9px] font-bold uppercase tracking-[0.5em]">
              Secure_Admin_Session_Active
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostMock;
