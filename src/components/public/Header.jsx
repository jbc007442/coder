import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Terminal, Hash, Activity, Zap } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'home.js', path: '/' },
    { name: 'node_guide.sh', path: '/node-prep' },
    { name: 'laravel_guide.artisan', path: '/laravel-prep' },
    { name: 'mock_tests.exe', path: '/tests' },
  ];

  // Professional Light Terminal Styles
  const linkStyles = ({ isActive }) =>
    `relative flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold tracking-tight transition-all duration-200 uppercase ${
      isActive
        ? 'text-emerald-600 bg-emerald-50 border-x border-slate-900'
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-[60] w-full bg-[#FDFDFD] border-b-2 border-slate-900 font-mono">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand/Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative p-1 rounded-lg overflow-hidden border-2 border-slate-900 bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Terminal className="w-5 h-5 text-slate-900" />
            </div>
            <span className="text-sm font-black tracking-widest text-slate-900 uppercase flex items-center">
              Tarun<span className="text-emerald-600">.Dev</span>
              <span className="ml-1 w-2 h-4 bg-emerald-500 animate-pulse"></span>
            </span>
          </Link>

          {/* Desktop Navigation - Console Tab Style */}
          <nav className="hidden lg:flex items-center  h-16">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkStyles}>
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-emerald-600' : 'text-slate-300'}>
                      {isActive ? '>' : '#'}
                    </span>
                    {link.name}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* System Status & Actions */}
          <div className="hidden md:flex items-center gap-6">
            {/* Restored Login Link */}
            <Link
              to="/login"
              className="text-[10px] font-bold text-slate-400 hover:text-emerald-600 uppercase tracking-widest transition-colors"
            >
              [ Auth_Login ]
            </Link>
            <div className="flex items-center gap-4 px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-md">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  Lat: 12ms
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  Status: 200
                </span>
              </div>
            </div>

            <Button className="h-10 bg-slate-900 hover:bg-emerald-600 text-white rounded-none font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_0px_#10b981] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all border-2 border-slate-900 px-6">
              EXEC_START()
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-900 border-2 border-slate-900 bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t-2 border-slate-900 bg-white p-6 space-y-6">
          <nav className="flex flex-col gap-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4 px-3">
              ./directory/nav
            </p>
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={linkStyles}
              >
                {({ isActive }) => (
                  <>
                    <span>{isActive ? '>' : '$'}</span>
                    {link.name}
                  </>
                )}
              </NavLink>
            ))}
            <div className="h-4" />
            <div className="flex flex-col gap-4 px-3">
              <Button className="w-full bg-slate-900 text-white rounded-none h-12 text-xs uppercase font-black tracking-widest shadow-[4px_4px_0px_0px_#10b981]">
                System_Access
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
