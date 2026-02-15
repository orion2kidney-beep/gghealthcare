import React from 'react';
import { SectionId } from '../types';
import { Plane, Building2, FileText, UserCheck, Stethoscope, HeartHandshake, FileSearch, Camera } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: FileSearch,
      title: "Pre-arrival Assessment",
      desc: "We analyze your previous medical records and suggest the best Doctor and Hospital to you, to suit your health and cost."
    },
    {
      icon: FileText,
      title: "Visa Assistance",
      desc: "Comprehensive support for medical visa applications and extensions for patients and attendants."
    },
    {
      icon: Plane,
      title: "Travel & Logistics",
      desc: "Airport transfers, flight booking assistance, and local transportation arrangement."
    },
    {
      icon: Building2,
      title: "Accommodation",
      desc: "Comfortable stay options near hospitals ranging from budget guest houses to 5-star hotels."
    },
    {
      icon: Stethoscope,
      title: "Doctor Consultations",
      desc: "Priority appointments with top specialists and second opinion services before you travel."
    },
    {
      icon: UserCheck,
      title: "Personal Care Manager",
      desc: "A dedicated case manager assigned to you for 24/7 assistance throughout your stay."
    },
    {
      icon: HeartHandshake,
      title: "Post-Op Care",
      desc: "Arrangement of nursing care, physiotherapy, and follow-up consultations after discharge."
    },
    {
      icon: Camera,
      title: "Family Tourism",
      desc: "After treatment, tourism for family in India. We organize sightseeing tours to explore the country's beauty."
    }
  ];

  return (
    <section id={SectionId.SERVICES} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Concierge Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We don't just connect you to a hospital; we manage every aspect of your medical journey so you can focus on healing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl border border-slate-100 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                <service.icon className="h-7 w-7 text-primary-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;