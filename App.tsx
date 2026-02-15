import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Treatments from './components/Treatments';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { SectionId } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HOME);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 selection:bg-primary-100 selection:text-primary-900">
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />
      
      <main>
        {/* Sections */}
        <Hero scrollToSection={scrollToSection} />
        
        {/* About Section (Brief inline or specialized component) */}
        <section id={SectionId.ABOUT} className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
             <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">Who We Are</h2>
             <h3 className="text-3xl font-serif font-bold text-slate-900 mb-6">Your Bridge to Better Health</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               G&G Healthcare, a flagship unit of <span className="font-semibold text-slate-800">Gulati and Gulati Group Private Limited</span>, is a premier medical tourism facilitator committed to connecting international patients with India's finest healthcare providers. Conceived and nurtured by a Super Specialist Medical Doctor with 55 years of International and Local experience in the field of Hospital Medicine. Located in the heart of Noida, we offer personalized care packages that combine world-class medical treatment with the warmth of Indian hospitality.
             </p>
          </div>
        </section>

        <Services />
        <Treatments />
        <Process />
        <Contact />
      </main>

      <Footer scrollToSection={scrollToSection} />
    </div>
  );
};

export default App;

// <Gallery />
//<Testimonials />