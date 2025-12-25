import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'sonner';
import {
  User,
  Mail,
  UserPlus,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Terminal,
  Activity,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const API_URL = 'http://localhost:3001/users';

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

const PostUser = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email) {
      toast.error('STDOUT: ERROR - Null value detected in required fields');
      return;
    }

    setIsLoading(true);
    try {
      await axios.post(API_URL, { name, email });
      toast.success('STDOUT: SUCCESS - Node provisioned successfully');
      setName('');
      setEmail('');
    } catch (error) {
      toast.error('STDOUT: FATAL - Write access denied');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gauze font-mono selection:bg-emerald-100 relative overflow-hidden p-6">
      <Toaster position="top-right" richColors />

      {/* Ghost Matrix Rain Effect */}
      <MatrixBackground />

      <div className="w-full max-w-md relative z-10">
        {/* Technical Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-emerald-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
            <Cpu size={14} /> Provisioning_Protocol_v1.0
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">
            Register_<span className="text-emerald-600">Node</span>
          </h1>
        </div>

        {/* LASER ANIMATED CONTAINER */}
        <div className="relative group p-[2px] rounded-2xl overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.05)]">
          {/* Emerald Laser Beam */}
          <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#10b981_50%,transparent_55%,transparent_100%)] opacity-100"></div>

          {/* Form Terminal Body */}
          <form
            onSubmit={handleSubmit}
            className="relative bg-white/90 backdrop-blur-md rounded-2xl border-2 border-slate-900 overflow-hidden"
          >
            {/* Window Header */}
            <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              </div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                provision_user.sh
              </span>
              <Activity className="w-3 h-3 text-emerald-900" />
            </div>

            <div className="p-8 space-y-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                  $ identifier_label
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    placeholder="FULL_NAME"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-slate-900 outline-none transition-all placeholder:text-slate-300 text-sm font-bold tracking-tight"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                  $ network_address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  </div>
                  <input
                    type="email"
                    placeholder="EMAIL@DOMAIN.ROOT"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-slate-900 outline-none transition-all placeholder:text-slate-300 text-sm font-bold tracking-tight"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-7 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-[6px_6px_0px_0px_#10b981] active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 group border-2 border-slate-900 mt-4"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    INITIALIZE_NODE(){' '}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>

              <div className="pt-6 border-t border-dashed border-slate-200 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Already synced?{' '}
                  <a href="/login" className="text-emerald-600 hover:underline">
                    [ Return_To_Auth ]
                  </a>
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Security / System Logs Footer */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              Verified_Security_Layer
            </span>
          </div>
          <div className="w-full flex items-center gap-2 opacity-10">
            <div className="h-[1px] bg-slate-900 flex-1"></div>
            <div className="text-[8px] font-bold">SYS_READY</div>
            <div className="h-[1px] bg-slate-900 flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostUser;
