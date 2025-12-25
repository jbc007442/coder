import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { toast, Toaster } from 'sonner';
import { generateFakeJWT } from '@/utils/auth';
import { Mail, ArrowRight, ShieldCheck, Terminal, Cpu, Lock } from 'lucide-react';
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

const Login = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!email) {
      toast.error('STDOUT: ERROR - Email required');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(API_URL);
      const user = res.data.find((u) => u.email === email);

      if (!user) {
        toast.error('STDOUT: 404 - User not found');
        setLoading(false);
        return;
      }

      const token = generateFakeJWT(user);
      localStorage.setItem('token', token);

      toast.success('STDOUT: SUCCESS - Auth granted');
      setTimeout(() => navigate('/dashboard'), 500);
    } catch {
      toast.error('STDOUT: FATAL - Login sequence failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gauze font-mono selection:bg-slate-900 selection:text-white relative overflow-hidden">
      <Toaster position="top-right" richColors />

      {/* Layer 2: Subtle Matrix Rain */}
      <MatrixBackground />

      {/* Layer 3: Engineering Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md px-6 relative z-10">
        {/* Branding Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-emerald-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
            <Cpu size={14} /> Access_Protocol_v4.0
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">
            User_<span className="text-emerald-600">Login</span>
          </h1>
        </div>

        {/* LASER ANIMATED CONTAINER */}
        <div className="relative p-[2px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
          {/* Rotating Laser Beam */}
          <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#059669_50%,transparent_55%,transparent_100%)] opacity-100"></div>

          {/* Login Card Terminal Body */}
          <div className="relative bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 overflow-hidden">
            {/* Window Header */}
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                auth_gate.sh
              </span>
            </div>

            <div className="p-8">
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">
                    $ Enter_Credentials:
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                    </div>
                    <input
                      type="email"
                      placeholder="IDENTIFIER@ROOT"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-slate-900 outline-none transition-all placeholder:text-slate-300 text-sm font-bold tracking-tight"
                    />
                  </div>
                </div>

                <Button
                  disabled={loading}
                  className="w-full py-7 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-[6px_6px_0px_0px_#10b981] active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Execute_Auth(){' '}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>

              {/* Bottom Actions */}
              <div className="mt-8 pt-6 border-t border-dashed border-slate-200 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  No access key?{' '}
                  <Link to="/signup" className="text-emerald-600 hover:underline">
                    [ Request_Admission ]
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security / System Logs Footer */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              AES-256_Enforced
            </span>
          </div>
          <div className="w-full flex items-center gap-2 opacity-10">
            <div className="h-[1px] bg-slate-900 flex-1"></div>
            <div className="text-[8px] font-bold">SYS_LOAD: 0.04</div>
            <div className="h-[1px] bg-slate-900 flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
