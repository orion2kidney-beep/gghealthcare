import React from 'react';
import { SectionId } from '../types';
import { ArrowRight } from 'lucide-react';

const Treatments: React.FC = () => {
  const treatments = [
    {
      title: "Cardiac Sciences",
      desc: "Bypass surgery, angioplasty, and heart transplants by world-renowned cardiologists.",
      img: "https://picsum.photos/400/300?random=1"
    },
    {
      title: "Oncology (Cancer Care)",
      desc: "Advanced chemotherapy, radiation therapy, and surgical oncology using CyberKnife tech.",
      img: "https://picsum.photos/400/300?random=2"
    },
    {
      title: "Orthopedics",
      desc: "Knee and hip replacement, spine surgery, and sports medicine with robotic precision.",
      img: "https://picsum.photos/400/300?random=3"
    },
    {
      title: "Cosmetic Surgery",
      desc: "Hair transplants, liposuction, rhinoplasty, and facelifts at accredited clinics.",
      img: "https://picsum.photos/400/300?random=4"
    },
    {
      title: "Organ Transplants",
      desc: "Liver, kidney, and bone marrow transplants with high success rates.",
      img: "https://picsum.photos/400/300?random=5"
    },
    {
      title: "Fertility & IVF",
      desc: "Comprehensive fertility treatments helping families grow with care and privacy.",
      img: "https://picsum.photos/400/300?random=6"
    }
  ];

  return (
    <section id={SectionId.TREATMENTS} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Specialties</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2">
              Center of Excellence
            </h2>
            <p className="text-lg text-slate-600 mt-4">
              Access India's top medical specialists across a wide range of disciplines.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-800 transition-colors mt-4 md:mt-0">
            View All Specialties <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((item, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 mb-4">{item.desc}</p>
                <a href="#" className="inline-flex items-center text-sm font-semibold text-secondary-600 hover:text-secondary-700">
                  Learn more <ArrowRight size={14} className="ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
         <div className="mt-8 text-center md:hidden">
            <button className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-800 transition-colors">
            View All Specialties <ArrowRight size={18} />
          </button>
         </div>
      </div>
    </section>
  );
};

export default Treatments;