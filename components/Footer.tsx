import React from 'react';
import { SectionId } from '../types';
import { HeartPulse, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

interface FooterProps {
    scrollToSection: (id: SectionId) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollToSection }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-2 text-white">
              <HeartPulse className="h-6 w-6 text-secondary-500" />
              <span className="text-xl font-serif font-bold">G&G Healthcare</span>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-4">
              A Unit of Gulati and Gulati Group Private Limited
            </p>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted partner for medical tourism in India. World-class care, affordable prices, and end-to-end support.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-secondary-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-secondary-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-secondary-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-secondary-500 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => scrollToSection(SectionId.ABOUT)} className="hover:text-secondary-500">About Us</button></li>
              <li><button onClick={() => scrollToSection(SectionId.SERVICES)} className="hover:text-secondary-500">Our Services</button></li>
              <li><button onClick={() => scrollToSection(SectionId.TREATMENTS)} className="hover:text-secondary-500">Treatments</button></li>
              <li><button onClick={() => scrollToSection(SectionId.PROCESS)} className="hover:text-secondary-500">Process</button></li>
              <li><button onClick={() => scrollToSection(SectionId.CONTACT)} className="hover:text-secondary-500">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Popular Treatments</h4>
             <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-secondary-500">Cardiac Bypass</a></li>
              <li><a href="#" className="hover:text-secondary-500">Knee Replacement</a></li>
              <li><a href="#" className="hover:text-secondary-500">Cancer Treatment</a></li>
              <li><a href="#" className="hover:text-secondary-500">IVF & Fertility</a></li>
              <li><a href="#" className="hover:text-secondary-500">Dental Implants</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <address className="not-italic text-sm leading-relaxed">
              FF23, Ansal Fortune Arcade<br />
              Noida 201301, UP, India<br /><br />
              <div className="flex items-center gap-2">
                <span>+91 98719 02023</span>
                <a href="https://wa.me/919871902023" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 transition-colors" title="Chat on WhatsApp">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.248-.57-.397-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.506-.669-.514-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.757-.719 2.005-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </a>
              </div>
              orion2kidney@gmail.com
            </address>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} G&G Healthcare. A Unit of Gulati and Gulati Group Private Limited.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;