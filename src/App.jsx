import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import SocialLinks from './components/SocialLinks';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AtmosphericBackground from './components/AtmosphericBackground';
import GlassCursor from './components/GlassCursor';

export default function App() {
  return (
    <div className="min-h-screen text-[#111113]">
      <AtmosphericBackground />
      <GlassCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Experience />
        <SocialLinks />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
