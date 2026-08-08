import React, { useState } from 'react';
import { Cpu, Code, Brain, Users, Sparkles, CheckCircle2, Clock, Lightbulb, MessageSquare } from 'lucide-react';
import { skillCategories } from '../data/resumeData';

export const SkillsRadar: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sky-400 text-xs font-semibold mb-3">
            <Brain className="w-4 h-4" />
            <span>TECHNICAL & INTERPERSONAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Skills & Competencies
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Balanced core capabilities spanning programming logic, technical proficiency, creative problem-solving, and time management.
          </p>
        </div>

        {/* Category Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
            {skillCategories.map((cat, idx) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeCategoryIndex === idx
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {skillCategories[activeCategoryIndex].skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 hover:border-blue-500/40 transition-all shadow-xl group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                    {skill.name.includes('C ') ? (
                      <Code className="w-5 h-5" />
                    ) : skill.name.includes('Python') ? (
                      <Cpu className="w-5 h-5" />
                    ) : skill.name.includes('Creative') ? (
                      <Lightbulb className="w-5 h-5" />
                    ) : skill.name.includes('Communication') ? (
                      <MessageSquare className="w-5 h-5" />
                    ) : skill.name.includes('Time') ? (
                      <Clock className="w-5 h-5" />
                    ) : (
                      <Brain className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base">{skill.name}</h3>
                    <span className="text-xs text-slate-400">Proficiency Score</span>
                  </div>
                </div>

                <span className="text-lg font-bold text-sky-400 font-mono">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800 my-3">
                <div
                  className="bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-400 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
