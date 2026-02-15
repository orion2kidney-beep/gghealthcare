import React from 'react';
import { SectionId } from '../types';
import { ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section 
      id={SectionId.HOME} 
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Modern Hospital Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full">
        <div className="md:max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white text-xs md:text-sm mb-6 animate-fade-in-up">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span>A Unit of Gulati and Gulati Group Private Limited</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-lg">
            World-Class Healthcare, <br/>
            <span className="text-secondary-500">Accessible to All.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
            Experience advanced medical treatments in India at a fraction of global costs. 
            G&G Healthcare Concierge handles your entire journey from diagnosis to recovery.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={() => scrollToSection(SectionId.CONTACT)}
              className="px-8 py-4 bg-secondary-500 hover:bg-secondary-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              Start Your Journey
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => scrollToSection(SectionId.TREATMENTS)}
              className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Explore Treatments
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 justify-center md:justify-start text-white/80">
             <div>
                <p className="text-3xl font-bold text-white">50+</p>
                <p className="text-sm">Partner Hospitals</p>
             </div>
             <div className="w-px h-10 bg-white/20"></div>
             <div>
                <p className="text-3xl font-bold text-white">2k+</p>
                <p className="text-sm">Happy Patients</p>
             </div>
             <div className="w-px h-10 bg-white/20"></div>
             <div>
                <p className="text-3xl font-bold text-white">30%</p>
                <p className="text-sm">Cost Savings</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;