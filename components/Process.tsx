import React from 'react';
import { SectionId } from '../types';

const Process: React.FC = () => {
  const steps = [
    { num: '01', title: 'Consultation', desc: 'Send your reports. Get a free treatment plan and cost estimate from top doctors.' },
    { num: '02', title: 'Travel Planning', desc: 'We assist with Medical Visa, flight tickets, and accommodation booking.' },
    { num: '03', title: 'Arrival & Care', desc: 'Airport pickup and admission to the hospital. Your dedicated case manager is with you.' },
    { num: '04', title: 'Recovery', desc: 'Post-treatment recovery support, sightseeing (optional), and safe return home.' },
  ];

  return (
    <section id={SectionId.PROCESS} className="py-20 bg-primary-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-secondary-500 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary-500 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            How It Works
          </h2>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">
            Your journey to better health is simple and structured.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
               {/* Connecting line for desktop */}
               {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-700 -z-10"></div>
              )}
              
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-secondary-500 text-white font-bold text-xl flex items-center justify-center mb-6 shadow-lg relative z-10 border-4 border-primary-800">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-primary-100 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;