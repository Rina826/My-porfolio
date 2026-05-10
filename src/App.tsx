/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import FeaturedWorks from './components/FeaturedWorks';
import Experience from './components/Experience';
import TechSkills from './components/TechSkills';
import ClientEchoes from './components/ClientEchoes';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Send } from 'lucide-react';

export default function App() {
  return (
    <div className="bg-background text-on-surface font-sans selection:bg-primary-container selection:text-on-primary-fixed custom-scroll overflow-x-hidden min-h-screen">
      {/* Background Ambient Light Leaks */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-400/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full"></div>
      </div>

      <Navbar />

      <main className="w-full relative z-10">
        <Hero />

        <About />
        
        <Expertise />
        
        <FeaturedWorks />

        {/* Experience & Skills Section */}
        <section id="story" className="py-24 px-8 max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-12">My Evolution</h2>
              <Experience />
            </div>
            <div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-12">Technical Skills</h2>
              <TechSkills />
            </div>
          </div>
        </section>

        <ClientEchoes />
        
        <Contact />
        
        <Footer />
      </main>

      {/* Contextual Floating Action Button (Mobile) */}
      <a 
        href="#contact" 
        className="fixed bottom-8 right-8 w-16 h-16 bg-cyan-400 text-slate-950 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:scale-110 transition-all z-[70] md:hidden"
      >
        <Send size={24} fill="currentColor" />
      </a>
    </div>
  );
}
