import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Server, Terminal, ChevronRight, Hash, Activity, Cpu, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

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

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFD] font-mono selection:bg-slate-900 selection:text-white overflow-x-hidden">
      {/* SCANLINE OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 lg:pt-32 bg-gauze min-h-screen flex items-center overflow-hidden font-mono">
        {/* Layer 2: Soft Matrix Rain */}
        <MatrixBackground />

        {/* Layer 3: Soft Emerald Ambient Light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="mx-auto max-w-5xl px-6 w-full relative z-10">
          {/* LASER CONTAINER - Replaced dark shadow with a crisp slate one */}
          <div className="relative group p-[2px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
            {/* Laser - Using a darker green to contrast against white */}
            <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#059669_50%,transparent_55%,transparent_100%)] opacity-100"></div>

            {/* Terminal Window Content - White/Slate Theme */}
            <div className="relative rounded-2xl bg-white/90 backdrop-blur-md overflow-hidden border border-slate-200">
              {/* Top Header Bar */}
              <div className="bg-slate-50 px-5 py-4 flex items-center justify-between border-b border-slate-200">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
                  <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">
                  System_Console_v4.0
                </div>
                <div className="w-12"></div>
              </div>

              {/* Content Body */}
              <div className="p-8 lg:p-16">
                <div className="mb-10">
                  <h1 className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tighter mb-4 leading-tight">
                    DECRYPTING <br />
                    <span className="text-emerald-600 italic">KNOWLEDGE_BASE</span>
                  </h1>
                  <div className="h-1 w-24 bg-slate-900" />
                </div>

                <div className="relative mb-12 py-2">
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]"></div>
                  <div className="pl-8">
                    <p className="text-lg text-slate-500 font-bold max-w-2xl leading-relaxed">
                      <span className="text-emerald-600 mr-2">{'>'}</span>
                      Accessing Node.js and Laravel interview data streams...
                      <span className="animate-pulse ml-1 inline-block w-2 h-5 bg-emerald-500 align-middle"></span>
                    </p>
                  </div>
                </div>

                <button className="group relative overflow-hidden bg-slate-900 text-white rounded-xl px-12 h-16 font-black uppercase tracking-widest transition-all hover:bg-emerald-600 shadow-[8px_8px_0px_0px_#10b981] active:translate-x-1 active:translate-y-1 active:shadow-none">
                  EXECUTE_CMD()
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Path Selection - Animated Borders */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Node.js Card */}
            <Link to="/node-prep" className="relative group">
              <div className="absolute inset-0 bg-slate-900 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all"></div>
              <div className="relative border-2 border-slate-900 bg-white p-8 group-hover:bg-blue-50 transition-colors h-full">
                <Hash className="text-slate-200 absolute top-4 right-4 w-12 h-12" />
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-slate-900 text-green-400">
                    <Terminal size={24} />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-widest text-slate-400">
                    ID: NODE_V22
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">node.mastery()</h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Deep dive into Libuv threads, Event Loop starvation, and high-concurrency
                  architecture.
                </p>
                <div className="text-xs font-black text-blue-600 uppercase tracking-widest">
                  Initialize_Path_01_
                </div>
              </div>
            </Link>

            {/* Laravel Card */}
            <Link to="/laravel-prep" className="relative group">
              <div className="absolute inset-0 bg-slate-900 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all"></div>
              <div className="relative border-2 border-slate-900 bg-white p-8 group-hover:bg-red-50 transition-colors h-full">
                <Hash className="text-slate-200 absolute top-4 right-4 w-12 h-12" />
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-slate-900 text-red-500">
                    <Server size={24} />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-widest text-slate-400">
                    ID: LARAVEL_11
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">laravel.pro()</h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Service Container injection, Eloquent performance tuning, and robust background
                  queues.
                </p>
                <div className="text-xs font-black text-red-600 uppercase tracking-widest">
                  Initialize_Path_02_
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Log Style */}
      <section className="bg-slate-900 text-slate-500 py-12">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { label: 'THROUGHPUT', value: '10.2k_REQ/S' },
              { label: 'MODULES', value: '512_FILES' },
              { label: 'STATUS', value: 'STABLE_94%' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col border-l border-green-500/30 pl-4">
                <span className="text-[10px] font-bold tracking-widest uppercase mb-1">
                  {stat.label}
                </span>
                <span className="text-xl font-black text-white tracking-tighter">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
