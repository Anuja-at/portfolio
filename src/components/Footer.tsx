import React from 'react';
import { ArrowUp, Heart, MapPin } from 'lucide-react';
import { personalData } from '../data/resumeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
              AJ
            </span>
            <span>ANUJA JAYAN</span>
          </div>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            BTech IT Student • Thrissur, Kerala, India
          </p>
        </div>

        <div className="text-xs text-slate-500 text-center md:text-left">
          © {new Date().getFullYear()} Anuja Jayan. All rights reserved.
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all shadow-md"
          title="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
