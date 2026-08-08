import React from 'react';
import { ArrowRight, Mail, MapPin, Cpu, Check } from 'lucide-react';
import { personalData } from '../data/resumeData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <div id="about" className="relative pt-20 pb-8 sm:pt-24 px-4 sm:px-6 lg:px-8">
      <section className="max-w-7xl sm:px-6 sm:mt-12 mt-6 px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Heading, Objective & Actions */}
          <div className="lg:col-span-7">
            <h1 className="leading-none text-white tracking-tight">
              <span className="block text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] font-semibold">
                <span style={{ display: 'inline-block', transform: 'translateY(0px)', opacity: 1 }} className="tracking-tighter">
                  Anuja
                </span>
                <span className="block"></span>
                <span style={{ display: 'inline-block', transform: 'translateY(0px)', opacity: 1 }} className="tracking-tighter text-sky-400">
                  Jayan
                </span>
              </span>
            </h1>

            <p className="sm:mt-5 sm:text-2xl leading-relaxed max-w-2xl text-base text-white/80 tracking-tight mt-4 font-light">
              {personalData.title} at LBSITW. {personalData.objective}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight text-neutral-900 bg-white hover:bg-white/90 border border-white/10 transition-all cursor-pointer shadow-lg hover:scale-[1.02]"
              >
                <ArrowRight className="w-4 h-4 text-neutral-900" />
                <span>View Resume</span>
              </button>
              <a
                href={`mailto:${personalData.email}`}
                className="inline-flex items-center justify-center gap-2 hover:bg-white/15 text-sm font-medium text-white tracking-tight bg-white/10 border-white/10 border rounded-full pt-3 pr-5 pb-3 pl-5 shadow-sm backdrop-blur transition-all hover:scale-[1.02]"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>{personalData.email}</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <MapPin className="w-[18px] h-[18px] text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium tracking-tight text-white">{personalData.location}</p>
                  <p className="text-xs text-white/60 mt-0.5">Irinjalakuda, Thrissur</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <Cpu className="w-[18px] h-[18px] text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium tracking-tight text-white">BTech IT • LBSITW</p>
                  <p className="text-xs text-white/60 mt-0.5">C & Python Programming</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <Check className="w-[18px] h-[18px] text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium tracking-tight text-white">NSS Volunteer</p>
                  <p className="text-xs text-white/60 mt-0.5">2 Years Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Card Visual & Metrics */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] sm:aspect-[5/6] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.35)] bg-white/5 rounded-3xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop"
                alt="Anuja Jayan - IT & Programming"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: 'grayscale(30%) saturate(0.9) contrast(1.1)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>

              {/* Bottom Cards inside Image Frame */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/15 p-2.5 sm:p-3 shadow-lg text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-0.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                    <div className="text-base sm:text-lg font-semibold tracking-tight text-white">94%</div>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-white/70 truncate">Higher Sec</p>
                </div>

                <div className="rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/15 p-2.5 sm:p-3 shadow-lg text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-0.5">
                    <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                    <div className="text-base sm:text-lg font-semibold tracking-tight text-white">82%</div>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-white/70 truncate">SSLC Score</p>
                </div>

                <div className="rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/15 p-2.5 sm:p-3 shadow-lg text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-0.5">
                    <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                    <div className="text-base sm:text-lg font-semibold tracking-tight text-white">2 Yrs</div>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-white/70 truncate">NSS Service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
