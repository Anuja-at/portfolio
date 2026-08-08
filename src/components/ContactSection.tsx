import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, User, MessageSquare } from 'lucide-react';
import { personalData } from '../data/resumeData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sky-400 text-xs font-semibold mb-3">
            <Mail className="w-4 h-4" />
            <span>LET'S CONNECT & COLLABORATE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Get In Touch With Anuja
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Open for software internships, technical projects, programming discussions, and collaborative opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Information Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <a
              href={`mailto:${personalData.email}`}
              className="block bg-slate-950 border border-slate-800 hover:border-sky-500/50 p-5 rounded-2xl transition-all shadow-xl group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">EMAIL DIRECTLY</div>
                  <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                    {personalData.email}
                  </div>
                </div>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${personalData.phone}`}
              className="block bg-slate-950 border border-slate-800 hover:border-sky-500/50 p-5 rounded-2xl transition-all shadow-xl group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">PHONE / WHATSAPP</div>
                  <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                    +91 {personalData.phone}
                  </div>
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">LOCATION</div>
                  <div className="text-sm font-bold text-white">
                    Irinjalakuda, Thrissur, Kerala, India
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">VELUTHEDATH HOUSE, THUMBOOR PO</div>
                </div>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-blue-900/40 to-slate-950 border border-blue-500/30 hover:border-blue-400 p-5 rounded-2xl transition-all shadow-xl group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-sky-300 font-mono">CONNECT ON LINKEDIN</div>
                    <div className="text-sm font-bold text-white">Anuja Jayan</div>
                  </div>
                </div>
                <span className="text-xs text-sky-400 font-medium group-hover:translate-x-1 transition-transform">
                  View Profile →
                </span>
              </div>
            </a>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Send a Direct Message</h3>
            <p className="text-xs text-slate-400 mb-6">
              Fill out the form below to leave a note or inquire about internship opportunities.
            </p>

            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-slate-300">
                  Thank you for reaching out to Anuja Jayan. She will respond shortly to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                    placeholder="e.g. Internship Opportunity / Tech Discussion"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 resize-none"
                    placeholder="Write your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 shadow-lg shadow-blue-500/20 active:scale-98 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
