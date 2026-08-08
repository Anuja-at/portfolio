import React from 'react';
import { HeartHandshake, ShieldCheck, Award, Users, Sparkles, MapPin, CheckCircle } from 'lucide-react';

export const NSSSection: React.FC = () => {
  return (
    <section id="nss" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-950/80 via-slate-900 to-blue-950/80 border border-blue-500/30 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          {/* Background decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-3xl rounded-full -z-0" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-sky-300 text-xs font-semibold mb-4">
                <HeartHandshake className="w-4 h-4 text-rose-400" />
                <span>COMMUNITY LEADERSHIP & VOLUNTEER SERVICE</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
                2 Years Dedicated NSS Volunteer
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Active member of the <strong className="text-sky-300">National Service Scheme (NSS)</strong> for 2 continuous years. Spearheaded grassroots social initiatives, environmental sustainability campaigns, blood donation drives, and digital literacy awareness programs in Kerala communities.
              </p>

              {/* Impact Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-xs text-slate-200">Organized Blood Donation & Health Literacy Camps</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                  <Users className="w-5 h-5 text-sky-400 flex-shrink-0" />
                  <span className="text-xs text-slate-200">Led Teamwork & Community Outreach Drives</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                  <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <span className="text-xs text-slate-200">Campus Cleanliness & Environmental Green Initiatives</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                  <Award className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                  <span className="text-xs text-slate-200">2-Year Official Volunteer Service Recognition</span>
                </div>
              </div>
            </div>

            {/* Right Stat Badge Card */}
            <div className="lg:col-span-4 bg-slate-950/90 border border-blue-500/30 rounded-3xl p-6 text-center shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-blue-500/30">
                <HeartHandshake className="w-8 h-8" />
              </div>

              <div className="text-4xl font-extrabold text-white tracking-tight">2 YEARS</div>
              <div className="text-xs font-mono text-sky-400 uppercase tracking-widest mt-1">NSS SERVICE</div>

              <div className="mt-6 pt-6 border-t border-slate-800 text-xs text-slate-400 space-y-2">
                <div className="flex justify-between">
                  <span>Organization:</span>
                  <span className="text-slate-200 font-semibold">NSS India</span>
                </div>
                <div className="flex justify-between">
                  <span>Region:</span>
                  <span className="text-slate-200 font-semibold">Kerala Chapter</span>
                </div>
                <div className="flex justify-between">
                  <span>Focus:</span>
                  <span className="text-slate-200 font-semibold">Social Welfare & Youth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
