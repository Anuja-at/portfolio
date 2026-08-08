import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, CheckCircle, Star } from 'lucide-react';
import { educationList } from '../data/resumeData';

export const AcademicTimeline: React.FC = () => {
  return (
    <section id="academics" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sky-400 text-xs font-semibold mb-3">
            <GraduationCap className="w-4 h-4" />
            <span>EDUCATIONAL JOURNEY & DISTINCTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Academic Track Record
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Detailed timeline of Anuja Jayan's academic achievements, school distinction records, and undergraduate degree progress in Information Technology.
          </p>
        </div>

        {/* Timeline Cards */}
        <div className="relative border-l-2 border-blue-500/30 ml-4 sm:ml-8 lg:ml-12 space-y-12">
          {educationList.map((edu, idx) => (
            <div key={edu.id} className="relative pl-6 sm:pl-10 group">
              {/* Timeline dot */}
              <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-sky-400 group-hover:bg-sky-400 group-hover:scale-125 transition-all duration-200 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              {/* Card */}
              <div className="bg-slate-950 border border-slate-800 hover:border-blue-500/50 rounded-3xl p-6 sm:p-8 transition-all duration-300 shadow-xl shadow-blue-950/20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-mono font-semibold mb-2">
                      {edu.period}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-sm font-medium text-slate-300 flex items-center gap-2 mt-1">
                      <GraduationCap className="w-4 h-4 text-blue-400" />
                      {edu.institution} {edu.location && `• ${edu.location}`}
                    </p>
                  </div>

                  {/* Score Pill */}
                  <div className="flex items-center gap-2 bg-gradient-to-r from-blue-900/60 to-slate-900 border border-blue-500/30 px-4 py-2.5 rounded-2xl">
                    <Award className="w-5 h-5 text-amber-400" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Score / Status</div>
                      <div className="text-base font-bold text-sky-300">{edu.score}</div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">{edu.details}</p>

                {/* Highlights */}
                <div>
                  <h4 className="text-xs font-mono text-sky-400 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5" />
                    Key Academic Highlights
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {edu.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                        <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
