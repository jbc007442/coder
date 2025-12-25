import React from 'react';
import { ShieldCheck, Cpu, Globe, Zap } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t-2 border-slate-900 bg-[#FDFDFD] py-8 font-mono">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top Section: System Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 border-b border-slate-100 pb-10">
          {[
            { label: 'System_Node', value: 'v22.12.0', icon: <Cpu size={14} /> },
            {
              label: 'Deployment',
              value: 'STABLE',
              icon: <ShieldCheck size={14} className="text-emerald-500" />,
            },
            { label: 'Region', value: 'Global_CDN', icon: <Globe size={14} /> },
            {
              label: 'Uptime',
              value: '99.99%',
              icon: <Zap size={14} className="text-amber-500" />,
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col gap-1 border-l-2 border-slate-100 pl-4 hover:border-emerald-500 transition-colors group"
            >
              <dt className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                {stat.icon} {stat.label}
              </dt>
              <dd className="text-sm font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                {stat.value}
              </dd>
            </div>
          ))}
        </div>

        {/* Bottom Section: Copyright & Build Info */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-slate-900 text-white text-[10px] px-2 py-0.5 font-bold tracking-tighter uppercase">
              Build: 2025.A1
            </div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              © {currentYear}{' '}
              <span className="text-slate-900 underline decoration-emerald-500 decoration-2 underline-offset-4">
                Tarun.Dev
              </span>
            </p>
          </div>

          {/* Social / Link Commands */}
          <div className="flex items-center gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-emerald-600 transition-colors">
              [ github ]
            </a>
            <a href="#" className="hover:text-emerald-600 transition-colors">
              [ linkedin ]
            </a>
            <a href="#" className="hover:text-emerald-600 transition-colors">
              [ twitter ]
            </a>
          </div>
        </div>

        {/* Console Prompt Line */}
        <div className="mt-8 pt-4 border-t border-slate-50 flex items-center gap-2 opacity-30">
          <span className="text-emerald-500 font-black">{'>'}</span>
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-slate-400">
            System_Idle_Connection_Encrypted
          </span>
          <div className="w-2 h-4 bg-emerald-500 animate-pulse ml-auto" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
