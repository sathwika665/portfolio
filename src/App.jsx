import React from 'react';
import LandingLayout from './components/layout/LandingLayout';
import CreativeHero from './components/sections/CreativeHero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import CodingActivity from './components/sections/CodingActivity';
import Testimonials from './components/sections/Testimonials';
import ProductionProjects from './components/sections/ProductionProjects';
import CreativeSkills from './components/sections/CreativeSkills';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

function App() {
  return (
    <LandingLayout>
      <CreativeHero />
      <div className="space-y-32 pb-32">
        <About />
        <Experience />
        <CodingActivity />
        <Testimonials />
        <CreativeSkills />
        <ProductionProjects />
        <Achievements />
        <Contact />
      </div>
      <footer className="py-12 text-center text-sm text-slate-500 border-t border-white/5">
        <p>
          © 2026 · Designed & Built with <span className="text-primary-light font-bold">Passion</span> by Sathwika Kandi
        </p>
      </footer>
    </LandingLayout>
  );
}

export default App;
