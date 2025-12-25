import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Terminal, BookOpen, Loader2, ChevronRight, Hash, Code2 } from 'lucide-react';

const API_URL = 'http://localhost:3001/nodesyllabus';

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

const Node = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [nodesyllabus, setNodeSyllabus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNodeSyllabus = async () => {
      try {
        const res = await axios.get(API_URL);
        setNodeSyllabus(res.data);
      } catch (err) {
        console.error('STDOUT: ERROR - Node Fetch Failed');
      } finally {
        setLoading(false);
      }
    };
    fetchNodeSyllabus();
  }, []);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gauze font-mono selection:bg-emerald-100 relative overflow-x-hidden">
      {/* Ghost Matrix Layer */}
      <MatrixBackground />

      {/* Header - Terminal Style */}
      <header className="border-b-2 border-slate-900 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-1.5 rounded border border-slate-700">
              <Terminal className="w-5 h-5 text-emerald-500" />
            </div>
            <span className="font-black text-slate-900 uppercase tracking-tighter text-sm">
              Node<span className="text-emerald-600">.V8</span>_Mastery_Roadmap
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="animate-pulse text-emerald-500">●</span>
            {loading ? 'Status: Syncing' : 'System: Online'}
          </div>
        </div>
      </header>

      <main className="relative z-10 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Hero - Code Prompt Style */}
          <div className="mb-24 border-l-4 border-slate-900 pl-8">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              <ChevronRight size={14} className="animate-pulse" /> root@v8_engine:~$ node --init
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tighter leading-none mb-6">
              V8 <span className="text-emerald-600 italic">ARCHITECTURE</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl font-bold leading-relaxed">
              // Deep diving into Libuv event loop phases, stream piping, worker threads, and memory
              heap optimization.
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
              <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">
                Downloading_Neural_Network...
              </p>
            </div>
          ) : (
            nodesyllabus.map((topic) => (
              <section
                key={topic.id}
                className="mb-32 animate-in fade-in slide-in-from-bottom-8 duration-700"
              >
                {/* Laser Section Heading */}
                <div className="relative group p-[2px] rounded-xl overflow-hidden mb-12">
                  <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#10b981_50%,transparent_55%,transparent_100%)]"></div>
                  <div className="relative bg-white p-8 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-[10px] uppercase tracking-[0.4em] mb-2">
                      <Hash size={14} /> Module_Identifier: {topic.id}
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase mb-4">
                      {topic.title}
                    </h2>
                    <p className="text-slate-500 font-medium leading-relaxed max-w-2xl border-l-2 border-emerald-100 pl-6 italic">
                      "{topic.content.description}"
                    </p>
                  </div>
                </div>

                {/* Question Terminal Stream */}
                <div className="space-y-16">
                  {topic.content.questions.map((item, qIndex) => (
                    <div key={qIndex} className="relative group pl-10">
                      {/* Technical Connection Line */}
                      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-100 group-hover:bg-emerald-500 transition-all duration-500"></div>
                      <div className="absolute left-[-4px] top-4 w-3 h-3 rounded-full bg-white border-2 border-slate-200 group-hover:border-emerald-500 transition-all"></div>

                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 border border-emerald-100 rounded">
                          QUERY_BUFFER_0{qIndex + 1}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                          {item.q}
                        </h3>
                      </div>

                      {/* Brutalist Answer Card */}
                      <div className="bg-white border-2 border-slate-900 rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_#10b981] transition-all group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none">
                        <div className="p-6 sm:p-10 space-y-8">
                          <div className="flex items-start gap-5">
                            <div className="h-12 w-12 rounded-lg bg-slate-900 flex items-center justify-center shrink-0 shadow-lg">
                              <Code2 className="w-6 h-6 text-emerald-500" />
                            </div>
                            <p className="text-slate-600 text-sm sm:text-lg font-bold leading-relaxed border-l-2 border-slate-100 pl-6">
                              {item.a}
                            </p>
                          </div>

                          {item.code && (
                            <div className="rounded-xl overflow-hidden border-2 border-slate-900">
                              <div className="bg-slate-900 px-5 py-3 flex justify-between items-center">
                                <div className="flex gap-1.5">
                                  <div className="w-2 h-2 rounded-full bg-red-500" />
                                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                  <div className="w-2 h-2 rounded-full bg-green-500" />
                                </div>
                                <button
                                  onClick={() => handleCopy(item.code, `${topic.id}-${qIndex}`)}
                                  className="text-[9px] font-black text-slate-400 hover:text-emerald-400 uppercase tracking-widest flex items-center gap-2"
                                >
                                  {copiedIndex === `${topic.id}-${qIndex}`
                                    ? '[ EXECUTED_COPY ]'
                                    : '[ COPY_SOURCE ]'}
                                </button>
                              </div>
                              <pre className="p-6 bg-slate-50 overflow-x-auto text-emerald-700 font-mono text-xs sm:text-sm leading-relaxed scrollbar-thin scrollbar-thumb-emerald-200">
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

          {/* End of Stream Footer */}
          <footer className="text-center py-24 border-t-2 border-slate-900 mt-20 bg-slate-50/50">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-slate-900 mb-8 shadow-[4px_4px_0px_0px_#10b981]">
              <BookOpen className="w-8 h-8 text-emerald-600" />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-2">
              Process_Memory_Dump_Complete
            </p>
            <p className="text-xs text-slate-500 font-bold italic tracking-tight">
              "Understanding the Event Loop is the first step to scaling infinity."
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Node;
