import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AcademicTimeline } from './components/AcademicTimeline';
import { SkillsRadar } from './components/SkillsRadar';
import { NSSSection } from './components/NSSSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [show3D, setShow3D] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).UnicornStudio) {
      try {
        (window as any).UnicornStudio.init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <div className={`min-h-screen relative font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* UnicornStudio Background Canvas Component requested by user */}
      <div
        data-us-project="N9XzvQXu7fA5SY2ewADJ"
        className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-30 z-0 overflow-hidden"
        style={{ width: '100vw', height: '100vh' }}
      ></div>

      {/* Embedded 3D Spline Interactive Canvas */}
      {show3D && (
        <div className="spline-container fixed top-0 left-0 w-full h-full pointer-events-none opacity-20 z-0 overflow-hidden">
          <iframe
            src="https://my.spline.design/aidatamodelinteraction-mdTL3FktFVHgDvFr5TKtnYDV"
            frameBorder="0"
            width="100%"
            height="100%"
            id="aura-spline"
            title="3D Aura Spline Interaction"
            className="w-full h-full"
          />
        </div>
      )}

      {/* Header Navbar */}
      <Navbar
        onOpenResume={() => setResumeModalOpen(true)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        show3D={show3D}
        setShow3D={setShow3D}
      />

      {/* Main Content Area */}
      <main className="relative z-10 space-y-12">
        <HeroSection onOpenResume={() => setResumeModalOpen(true)} />
        <AcademicTimeline />
        <SkillsRadar />
        <NSSSection />
        <ContactSection />
      </main>

      {/* Resume Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
