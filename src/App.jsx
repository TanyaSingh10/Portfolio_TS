import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import Experience from './components/Experience';
import TechnicalSkills from './components/TechnicalSkills';
import EducationAndCredentials from './components/EducationAndCredentials';
import About from './components/About';
import BeyondTheCode from './components/BeyondTheCode';
import Contact from './components/Contact';
import StudioCursor from './components/StudioCursor';

export default function App() {
  const [showGrid, setShowGrid] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen bg-[#EDECE6] text-[#171717] relative ${
          showGrid ? 'blueprint-grid' : ''
        }`}
      >
        <StudioCursor />
        <Navbar showGrid={showGrid} onToggleGrid={() => setShowGrid((p) => !p)} />
        <main>
          <Hero />
          <SelectedWork />
          <Experience />
          <TechnicalSkills />
          <EducationAndCredentials />
          <About />
          <BeyondTheCode />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
