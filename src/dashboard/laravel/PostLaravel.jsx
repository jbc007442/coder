import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'sonner';
import {
  Plus,
  Code2,
  ChevronRight,
  ShieldCheck,
  Activity,
  Cpu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const API_URL = 'http://localhost:3001/laravelsyllabus';

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const characters = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890';
    const charArray = characters.split('');
    const fontSize = 16;
    const columns = width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      // Use light semi-transparent white for the trail
      ctx.fillStyle = 'rgba(253, 253, 253, 0.1)';
      ctx.fillRect(0, 0, width, height);

      // Soft emerald-gray for the "ghost" code
      ctx.fillStyle = '#10b981';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50); // Slower speed for light mode
    return () => clearInterval(interval);
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-10 pointer-events-none" />;
};

const PostLaravel = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !question || !answer) {
      toast.error('STDOUT: ERROR - Required fields null');
      return;
    }

    setIsLoading(true);
    try {
      await axios.post(API_URL, {
        id: crypto.randomUUID(),
        title,
        content: {
          description,
          questions: [{ q: question, a: answer, code }],
        },
      });

      toast.success('STDOUT: SUCCESS - Topic Synced to Artisan_DB');
      setTitle('');
      setDescription('');
      setQuestion('');
      setAnswer('');
      setCode('');
    } catch (err) {
      toast.error('STDOUT: FATAL - Write access denied');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gauze-red font-mono selection:bg-red-100 relative overflow-hidden flex items-center justify-center p-6">
      <Toaster position="top-right" richColors />

      {/* Ghost Matrix Rain */}
      <MatrixBackground />

      <div className="w-full max-w-3xl relative z-10">
        {/* System Header */}
        <div className="mb-10 border-l-4 border-slate-900 pl-6">
          <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-[0.3em] mb-2">
            <Cpu className="w-4 h-4" /> root@artisan:~$ publish_roadmap_v2
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">
            Artisan <span className="text-red-600 italic">Publisher</span>
          </h1>
          <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-widest">
            Broadcast technical modules to the global Laravel registry.
          </p>
        </div>

        {/* LASER ANIMATED CONTAINER */}
        <div className="relative group p-[2px] rounded-2xl overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.05)]">
          {/* Red Laser Beam */}
          <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#ef4444_50%,transparent_55%,transparent_100%)] opacity-100"></div>

          {/* Form Terminal Body */}
          <form
            onSubmit={handleSubmit}
            className="relative bg-white/90 backdrop-blur-xl border-2 border-slate-900 rounded-2xl overflow-hidden"
          >
            {/* Window Controls */}
            <div className="bg-slate-900 px-5 py-3 flex items-center justify-between border-b border-slate-800">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                <div className="w-3 h-3 rounded-full bg-slate-700" />
                <div className="w-3 h-3 rounded-full bg-slate-700" />
              </div>
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.4em]">
                write_stream::roadmap.json
              </div>
              <Activity className="w-4 h-4 text-red-900" />
            </div>

            <div className="p-8 sm:p-12 space-y-10">
              {/* Metadata Section */}
              <div className="space-y-6">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="text-red-500">[01]</span> INIT_METADATA
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <input
                    type="text"
                    placeholder="TOPIC_TITLE"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-slate-900 rounded-xl outline-none transition-all placeholder:text-slate-300 font-bold"
                  />
                  <textarea
                    placeholder="TOPIC_DESCRIPTION_LOG..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-slate-900 rounded-xl outline-none transition-all min-h-[100px] font-bold"
                  />
                </div>
              </div>

              {/* Payload Section */}
              <div className="space-y-6">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="text-red-500">[02]</span> PUSH_PAYLOAD
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="INTERVIEW_QUESTION_STRING"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-slate-900 rounded-xl outline-none transition-all font-bold"
                  />
                  <textarea
                    placeholder="EXPERT_EXPLANATION_BLOCK..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-slate-900 rounded-xl outline-none transition-all min-h-[120px] font-bold"
                  />
                </div>
              </div>

              {/* Code Section */}
              <div className="space-y-4">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Code2 className="w-3 h-3" /> ATTACH_CODE_SNIPPET
                </div>
                <div className="rounded-xl bg-slate-900 p-1 border-2 border-slate-800 relative group">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="// Enter Elegant PHP Source Code..."
                    className="w-full p-6 bg-transparent text-red-400 font-mono text-xs outline-none min-h-[150px] placeholder:text-slate-700 leading-relaxed"
                  />
                  <div className="absolute bottom-4 right-4 text-[8px] font-black text-slate-700 uppercase tracking-widest">
                    Syntax: Laravel/PHP
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-dashed border-slate-200 flex flex-col sm:flex-row items-center gap-6">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-red-500 animate-pulse" />
                  <div className="w-4 h-8 bg-red-500 shadow-[0_0_15px_#ef4444] animate-pulse"></div>
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-8 bg-slate-900 hover:bg-red-600 text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(239,68,68,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3 border-2 border-slate-900"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Plus className="w-5 h-5" /> BROADCAST_TO_ROADMAP()
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>

        {/* Security / System Logs Footer */}
        <div className="mt-10 flex flex-col items-center gap-4 text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              Secure_Admin_Write_Enabled
            </span>
          </div>
          <div className="w-full flex items-center gap-2 opacity-10">
            <div className="h-[1px] bg-slate-900 flex-1"></div>
            <div className="text-[8px] font-bold">UPTIME: 99.98%</div>
            <div className="h-[1px] bg-slate-900 flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostLaravel;
