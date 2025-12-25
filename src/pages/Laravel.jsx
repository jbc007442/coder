import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import {
  Server,
  Copy,
  Check,
  Code2,
  HelpCircle,
  Loader2,
  ChevronRight,
  Hash,
  Terminal,
} from 'lucide-react';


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

const Laravel = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [laravelsyllabus, setLaravelSyllabus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLaravelSyllabus = async () => {
      try {
        const res = await axios.get(API_URL);
        setLaravelSyllabus(res.data);
      } catch (err) {
        console.error('STDOUT: ERROR - Laravel Fetch Failed');
      } finally {
        setLoading(false);
      }
    };
    fetchLaravelSyllabus();
  }, []);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gauze font-mono selection:bg-red-100 relative overflow-x-hidden">
      <MatrixBackground />

      {/* Header - Terminal Navigation Bar */}
      <header className="border-b-2 border-slate-900 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-1.5 rounded border border-slate-700">
              <Server className="w-5 h-5 text-red-500" />
            </div>
            <span className="font-black text-slate-900 uppercase tracking-tighter text-sm">
              Laravel<span className="text-red-600">.Artisan</span>_Roadmap
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block px-3 py-1 bg-red-50 border border-red-100 rounded text-[10px] font-bold text-red-600 uppercase tracking-widest">
              Status: Verified
            </div>
            <Hash className="w-4 h-4 text-slate-300" />
          </div>
        </div>
      </header>

      <main className="relative z-10 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section - Brutalist Terminal Style */}
          <div className="mb-24 border-l-4 border-slate-900 pl-8">
            <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              <ChevronRight size={14} className="animate-pulse" /> root@artisan:~$ init_framework
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tighter leading-none mb-6">
              MASTER <span className="text-red-600 italic">LARAVEL</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl font-bold leading-relaxed">
              // Mastery of the request lifecycle, Eloquent ORM performance, and robust service
              container architecture.
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
              <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">
                Hydrating_Syllabus_Stream...
              </p>
            </div>
          ) : (
            laravelsyllabus.map((topic) => (
              <section key={topic.id} className="mb-32">
                {/* Section Header with Laser Effect */}
                <div className="relative group p-[2px] rounded-xl overflow-hidden mb-12">
                  <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#ef4444_50%,transparent_55%,transparent_100%)]"></div>
                  <div className="relative bg-white p-8 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-2 text-red-600 font-bold text-[10px] uppercase tracking-[0.3em] mb-2">
                      <Terminal size={14} /> Section_Module: {topic.id}
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase mb-4">
                      {topic.title}
                    </h2>
                    <p className="text-slate-500 font-medium leading-relaxed max-w-2xl">
                      {topic.content.description}
                    </p>
                  </div>
                </div>

                {/* Questions Grid */}
                <div className="space-y-12">
                  {topic.content.questions.map((item, qIndex) => (
                    <div key={qIndex} className="relative group pl-8">
                      {/* Vertical line connector */}
                      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-100 group-hover:bg-red-500 transition-colors"></div>

                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs font-black text-red-600 bg-red-50 px-2 py-1 rounded">
                          REQ_0{qIndex + 1}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                          {item.q}
                        </h3>
                      </div>

                      <div className="bg-white border-2 border-slate-900 rounded-xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(239,68,68,1)] transition-all group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none">
                        <div className="p-6 sm:p-8 space-y-6">
                          <div className="flex items-start gap-4">
                            <div className="h-10 w-10 rounded bg-slate-900 flex items-center justify-center shrink-0">
                              <Code2 className="w-5 h-5 text-red-500" />
                            </div>
                            <p className="text-slate-600 text-sm sm:text-base font-bold leading-relaxed italic border-l-2 border-slate-100 pl-4">
                              "{item.a}"
                            </p>
                          </div>

                          {item.code && (
                            <div className="rounded-lg overflow-hidden border border-slate-200">
                              <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex justify-between items-center">
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                                  artisan_terminal.log
                                </span>
                                <button
                                  onClick={() => handleCopy(item.code, `${topic.id}-${qIndex}`)}
                                  className="text-[9px] font-black text-slate-500 hover:text-red-600 uppercase flex items-center gap-1"
                                >
                                  {copiedIndex === `${topic.id}-${qIndex}`
                                    ? '[ COPIED ]'
                                    : '[ COPY_CODE ]'}
                                </button>
                              </div>
                              <pre className="p-5 bg-[#fafafa] overflow-x-auto text-red-600 font-mono text-xs leading-relaxed">
                                <code>{item.code}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}

          {/* Terminal Footer */}
          <footer className="text-center py-20 border-t-2 border-slate-900 mt-20">
            <div className="inline-block p-4 bg-slate-900 text-white rounded mb-6">
              <Hash size={24} />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-2">
              Artisan_Session_Terminated
            </p>
            <p className="text-xs text-slate-500 font-bold max-w-xs mx-auto italic leading-relaxed">
              "Elegant syntax is the hallmark of a master architect."
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Laravel;
