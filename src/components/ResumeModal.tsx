import React, { useState } from 'react';
import { X, Download, Printer, Copy, Check, FileText, Mail, Phone, MapPin, Linkedin, GraduationCap, Award, BookOpen, HeartHandshake, User } from 'lucide-react';
import { personalData, educationList, skillCategories } from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const textContent = `
ANUJA JAYAN
Email: ${personalData.email} | Phone: ${personalData.phone}
Location: ${personalData.address}
LinkedIn: ${personalData.linkedin}

OBJECTIVE:
${personalData.objective}

EDUCATION:
- Pursuing BTech Information Technology (2025-2029) at LBSITW (LBS Institute of Technology for Women)
- Higher Secondary Education (2023-2025) at St Mary's GHSS Kuzhikkattusserry - Score: 94%
- SSLC (2023) at Vijayagiri Public School - Score: 82%

SKILLS:
- Technical: C Programming, Python, Problem Solving, Information Technology Fundamentals
- Soft Skills: Creative Thinking, Communication Skills, Time Management

ACTIVITIES:
- NSS Volunteer for 2 years (National Service Scheme)

PERSONAL DETAILS:
- Date of Birth: ${personalData.dateOfBirth}
- Nationality: ${personalData.nationality}
- Languages: ${personalData.languages.join(', ')}

REFERENCE:
- ${personalData.reference.name} (${personalData.reference.title}), ${personalData.reference.organization}
  Email: ${personalData.reference.email}
`;
    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-blue-500/30 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto text-white shadow-2xl relative my-8 p-6 sm:p-10">
        {/* Sticky Action Header */}
        <div className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-md pb-4 mb-6 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-sky-400" />
            <h2 className="text-lg font-bold text-white">Official Resume Document</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied CV' : 'Copy Text'}
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Formatted Resume Card */}
        <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-xl font-sans text-sm border border-slate-200 print:shadow-none print:p-0">
          {/* Header Banner */}
          <div className="border-b-2 border-blue-800 pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
                ANUJA JAYAN
              </h1>
              <p className="text-sm font-semibold text-sky-700 mt-1">
                BTech Information Technology Student | C & Python Developer
              </p>
            </div>

            <div className="text-xs space-y-1 text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-800" />
                <span>{personalData.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-blue-800" />
                <span>{personalData.phone}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-800" />
                <span>{personalData.address}</span>
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column */}
            <div className="md:col-span-5 space-y-6 border-r border-slate-200 pr-0 md:pr-6">
              {/* Technical Skills */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-blue-800" />
                  Skills
                </h3>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li><strong>Programming:</strong> C, Python</li>
                  <li><strong>Technical:</strong> Data Structures, IT Logic</li>
                  <li><strong>Soft Skills:</strong> Creative Thinking, Communication, Time Management, Problem-Solving</li>
                </ul>
              </div>

              {/* Personal Details */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-blue-800" />
                  Personal Details
                </h3>
                <div className="text-xs text-slate-700 space-y-1">
                  <div><strong>Date of Birth:</strong> {personalData.dateOfBirth}</div>
                  <div><strong>Nationality:</strong> {personalData.nationality}</div>
                  <div><strong>Place:</strong> {personalData.place}</div>
                </div>
              </div>

              {/* Interests */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-800" />
                  Interests
                </h3>
                <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                  {personalData.interests.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Activities */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-blue-800" />
                  Activities
                </h3>
                <p className="text-xs text-slate-700">
                  NSS VOLUNTEER for 2 years (National Service Scheme)
                </p>
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800">
                  Languages
                </h3>
                <p className="text-xs text-slate-700">{personalData.languages.join(', ')}</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-7 space-y-6">
              {/* Objective */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800">
                  Objective
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {personalData.objective}
                </p>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-800" />
                  Education
                </h3>
                <div className="space-y-4 text-xs">
                  {educationList.map((edu) => (
                    <div key={edu.id} className="border-l-2 border-blue-800 pl-3">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{edu.degree}</span>
                        <span className="text-blue-800">{edu.period}</span>
                      </div>
                      <div className="text-slate-600">{edu.institution}</div>
                      <div className="text-sky-700 font-semibold mt-0.5">Score: {edu.score}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reference */}
              <div>
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider pb-1 mb-2 border-b border-blue-800">
                  Reference
                </h3>
                <div className="text-xs text-slate-700">
                  <div className="font-bold">{personalData.reference.name} - {personalData.reference.organization}</div>
                  <div className="text-slate-600">{personalData.reference.title}</div>
                  <div className="text-blue-800 font-mono">{personalData.reference.email}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
