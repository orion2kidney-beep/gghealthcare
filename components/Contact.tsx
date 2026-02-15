import React from 'react';
import { SectionId } from '../types';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary-600 font-semibold tracking-wider uppercase text-sm">Get in Touch</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2 mb-6">
            Start Your Medical Journey
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Contact us for a consultation. Our team is available 24/7 to answer your queries regarding treatments, doctors, and logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Address */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
            <div className="p-4 bg-primary-100 rounded-full text-primary-600 mb-6">
              <MapPin size={32} />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Our Office</h4>
            <p className="text-slate-800 font-semibold mb-1 text-xs uppercase tracking-wide">Gulati and Gulati Group Private Limited</p>
            <p className="text-slate-600 leading-relaxed">
              FF23, Ansal Fortune Arcade<br/>
              Noida 201301, UP, India
            </p>
          </div>

          {/* Phone */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
            <div className="p-4 bg-primary-100 rounded-full text-primary-600 mb-6">
              <Phone size={32} />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Phone</h4>
            <p className="text-slate-600 mb-4">
              Available Mon-Sat 9am to 6pm IST
            </p>
            <div className="flex flex-col items-center gap-2">
              <span className="text-lg font-semibold text-slate-800">+91 98719 02023</span>
              <a 
                href="https://wa.me/919871902023" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors px-4 py-2 bg-green-50 rounded-full"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.248-.57-.397-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.506-.669-.514-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.757-.719 2.005-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
            <div className="p-4 bg-primary-100 rounded-full text-primary-600 mb-6">
              <Mail size={32} />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Email</h4>
            <p className="text-slate-600 mb-4">
              Drop us a line anytime
            </p>
            <a href="mailto:orion2kidney@gmail.com" className="text-lg font-semibold text-primary-600 hover:text-primary-700 transition-colors">
              orion2kidney@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;