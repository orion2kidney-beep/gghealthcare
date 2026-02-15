import React from 'react';
import { SectionId } from '../types';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const patients = [
    {
      name: "Ahmed Al-Fayed",
      country: "UAE",
      treatment: "Cardiac Surgery",
      image: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      quote: "The care I received was exceptional. G&G handled everything from my visa to my recovery. I feel 20 years younger."
    },
    {
      name: "Sarah Jenkins",
      country: "UK",
      treatment: "Dental Implants",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      quote: "Affordable and world-class. I saved 70% compared to London prices and had a wonderful holiday afterwards."
    },
    {
      name: "Michael Chen",
      country: "Singapore",
      treatment: "Orthopedics",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      quote: "The doctors were incredibly professional. The G&G team made me feel like family, not just a patient."
    },
    {
      name: "Elena Rodriguez",
      country: "Spain",
      treatment: "Cosmetic Surgery",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      quote: "I am thrilled with the results. The facilities were state-of-the-art and the staff was very attentive."
    },
    {
      name: "David & Martha",
      country: "Kenya",
      treatment: "Fertility Treatment",
      image: "https://images.unsplash.com/photo-1542596594-649edbc13630?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      quote: "Our dream of starting a family finally came true thanks to the specialists G&G introduced us to."
    },
    {
      name: "Kwame Osei",
      country: "Ghana",
      treatment: "Oncology",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      quote: "A second chance at life. The personalized care manager was with me every step of the way."
    }
  ];

  return (
    <section id={SectionId.TESTIMONIALS} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Patient Success Stories
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real people, real recoveries. See the smiles of patients who trusted us with their health journey in India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {patients.map((patient, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-64 overflow-hidden relative group">
                <img 
                  src={patient.image} 
                  alt={patient.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <span className="inline-block px-3 py-1 bg-secondary-500 text-white text-xs font-bold rounded-full mb-1">
                    {patient.treatment}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-4 text-primary-500">
                  <Quote size={32} className="fill-current opacity-20" />
                </div>
                <p className="text-slate-600 italic mb-6 flex-1 text-sm leading-relaxed">"{patient.quote}"</p>
                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900">{patient.name}</h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">{patient.country}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;