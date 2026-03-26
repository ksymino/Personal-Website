'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroSection from './IntroSection';
import Navigation from './Navigation';
import HeroSection from './sections/HeroSection';
import BackgroundSection from './sections/BackgroundSection';
import SkillsSection from './sections/SkillsSection';
import ConnectSection from './sections/ConnectSection';
import FooterSection from './sections/FooterSection';
import ClickSparks from './ClickSparks';

export default function ClientPage() {
  const [introDone, setIntroDone] = useState(false);

  const showIntro = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroDone(false);
  };

  return (
    // relative so absolute-positioned nav anchors here
    <div className="relative">
      <ClickSparks />

      <AnimatePresence mode="wait">
        {!introDone && (
          <IntroSection key="intro" onDismiss={() => setIntroDone(true)} />
        )}
      </AnimatePresence>

      <div style={{ opacity: introDone ? 1 : 0, transition: 'opacity 0.4s ease 0.15s' }}>
        {/* Navigation gets callback to re-trigger intro */}
        <Navigation onShowIntro={showIntro} />
        <HeroSection />

        <div className="max-w-5xl mx-auto px-6">
          <div className="h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(28,24,20,0.1),transparent)' }} />
        </div>

        <BackgroundSection />

        <div className="max-w-5xl mx-auto px-6">
          <div className="h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(28,24,20,0.1),transparent)' }} />
        </div>

        <SkillsSection />

        <div className="max-w-5xl mx-auto px-6">
          <div className="h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(28,24,20,0.1),transparent)' }} />
        </div>

        <ConnectSection />
        <FooterSection />
      </div>
    </div>
  );
}
