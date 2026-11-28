import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import CanvasParticles from './components/CanvasParticles';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProject from './components/FeaturedProject';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Internships from './components/Internships';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
      {/* Intro Preloader screen */}
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Main Portfolio body */}
      {!isLoading && (
        <div className="relative min-h-screen text-gray-200 dark:text-gray-200 light:text-gray-800 bg-[#030014] dark:bg-[#030014] light:bg-[#f8fafc] transition-colors duration-400">
          
          {/* Global Ambient Background Effects */}
          <CanvasParticles />
          <CustomCursor />
          
          {/* Header Sticky Navigation */}
          <Navbar />
          
          {/* Main content grid */}
          <main className="relative z-10 w-full">
            
            {/* 1. Hero Landing page */}
            <Hero />
            
            {/* 2. Flagship Featured Project */}
            <FeaturedProject />
            
            {/* 3. About Me Section */}
            <About />
            
            {/* 4. Skills & Competencies */}
            <Skills />
            
            {/* 5. Projects Repository */}
            <Projects />
            
            {/* 6. Experience Timeline Grid (Education & Internships combined side-by-side) */}
            <section id="experience" className="relative py-20 z-10 scroll-mt-20">
              <div className="max-w-7xl mx-auto px-6">
                
                {/* Section title */}
                <div className="text-center mb-16">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-3 tracking-tight">
                    Journey & Experience
                  </h2>
                  <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
                  <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
                    A timeline log detailing my academic career milestones and professional virtual internships.
                  </p>
                </div>

                {/* Side-by-side timeline grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <Education />
                  <Internships />
                </div>

              </div>
            </section>
            
            {/* 7. Hackathon Awards & Achievements */}
            <Achievements />
            
            {/* 8. Course Certifications */}
            <Certifications />
            
            {/* 9. Contact form */}
            <Contact />
            
          </main>
          
          {/* Footer quick links & Scroll to Top */}
          <Footer />

        </div>
      )}
    </ThemeProvider>
  );
}
