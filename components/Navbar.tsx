
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, HeartPulse } from 'lucide-react';
import { SectionId } from '../types';

interface NavbarProps {
  activeSection: SectionId;
  scrollToSection: (id: SectionId) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', id: SectionId.HOME },
    { label: 'About', id: SectionId.ABOUT },
    { label: 'Services', id: SectionId.SERVICES },
    { label: 'Treatments', id: SectionId.TREATMENTS },
    { label: 'Process', id: SectionId.PROCESS },
    { label: 'Contact', id: SectionId.CONTACT },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => scrollToSection(SectionId.HOME)}
          >
            <div className={`p-2 rounded-lg ${isScrolled ? 'bg-primary-50' : 'bg-white/20 backdrop-blur-sm'}`}>
              <HeartPulse className={`h-8 w-8 ${isScrolled ? 'text-primary-600' : 'text-white'}`} />
            </div>
            <div className="ml-3">
              <h1 className={`text-2xl font-serif font-bold ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
                G&G
              </h1>
              <p className={`text-xs tracking-wider uppercase ${isScrolled ? 'text-slate-500' : 'text-slate-200'}`}>
                Healthcare
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 xl:space-x-10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium transition-colors hover:text-primary-500 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-500 after:transform after:scale-x-0 after:transition-transform hover:after:scale-x-100 ${
                  activeSection === link.id
                    ? 'text-primary-500 after:scale-x-100'
                    : isScrolled
                    ? 'text-slate-700'
                    : 'text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection(SectionId.CONTACT)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all shadow-sm hover:shadow-md active:scale-95 ${
                isScrolled
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-white text-primary-900 hover:bg-slate-100'
              }`}
            >
              <Phone size={16} />
              <span>Get a Quote</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${
                isScrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  scrollToSection(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors ${
                  activeSection === link.id 
                    ? 'bg-primary-50 text-primary-600' 
                    : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
             <button
              onClick={() => {
                scrollToSection(SectionId.CONTACT);
                setIsMobileMenuOpen(false);
              }}
              className="mt-4 w-full flex justify-center items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-primary-600 text-white hover:bg-primary-700 active:scale-95 transition-all"
            >
              <Phone size={16} />
              <span>Free Consultation</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
