import React, { useState, useEffect } from 'react';
import { Code2, FileText, Mail, Menu, X, Sparkles, Phone, MapPin, ExternalLink } from 'lucide-react';
import { personalData } from '../data/resumeData';

interface NavbarProps {
  onOpenResume: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  show3D: boolean;
  setShow3D: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  isDarkMode,
  setIsDarkMode,
  show3D,
  setShow3D
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Academic Record', href: '#academics' },
    { name: 'NSS Service', href: '#nss' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDarkMode
            ? 'bg-slate-950/80 backdrop-blur-xl border-b border-blue-900/40 shadow-lg shadow-blue-950/20 py-3'
            : 'bg-white/80 backdrop-blur-xl border-b border-blue-100 shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
            AJ
          </div>
          <div>
            <span className={`font-semibold tracking-tight text-lg block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              ANUJA JAYAN
            </span>
            <span className="text-xs text-sky-400 font-medium block -mt-1">
              BTech IT • C & Python Developer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-blue-950/20 dark:bg-slate-900/60 backdrop-blur-md border border-blue-500/10 rounded-full px-4 py-1.5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                isDarkMode
                  ? 'text-slate-300 hover:text-white hover:bg-blue-600/20'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Toggle 3D Background */}
          <button
            onClick={() => setShow3D(!show3D)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border flex items-center gap-1.5 transition-all ${
              show3D
                ? 'border-sky-500/50 bg-sky-500/10 text-sky-400'
                : isDarkMode
                ? 'border-slate-800 text-slate-400 hover:text-slate-200'
                : 'border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            title="Toggle interactive 3D Spline backdrop"
          >
            <Sparkles className="w-3.5 h-3.5" />
            3D Canvas: {show3D ? 'ON' : 'OFF'}
          </button>

          {/* View Official Resume Button */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm shadow-blue-500/25 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            View Resume
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Contact
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenResume}
            className="p-2 rounded-lg text-xs bg-blue-600 text-white font-medium flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-xl border ${
              isDarkMode ? 'border-slate-800 text-white bg-slate-900' : 'border-slate-200 text-slate-900 bg-white'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b ${isDarkMode ? 'bg-slate-950/95 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'} px-6 py-5 shadow-xl`}>
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium py-2 border-b border-slate-800/20 text-slate-300 hover:text-sky-400"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setShow3D(!show3D);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-xs py-2 rounded-lg border border-sky-500/30 text-sky-400 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                3D Spline Backdrop: {show3D ? 'Enabled' : 'Disabled'}
              </button>
              <button
                onClick={() => {
                  onOpenResume();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-xs py-2.5 rounded-lg bg-blue-600 text-white font-semibold flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Open Official Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
