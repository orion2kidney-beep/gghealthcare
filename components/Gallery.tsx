import React from 'react';
import { SectionId } from '../types';
import { MapPin, Calendar, ScrollText } from 'lucide-react';

const Gallery: React.FC = () => {
  const photos = [
    {
      url: "https://drive.usercontent.google.com/download?id=1aBsVY8jqHjLxrKf0OZyxLRk9NESSrhsL&export=view&authuser=0",
      title: "Medical Camp Team",
      description: "G&G Healthcare Medical Mission in South Sudan"
    },
    {
      url: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=800",
      title: "Expert Medical Team",
      description: "Our specialists discussing complex cases"
    },
    {
      url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      title: "Modern Facilities",
      description: "State-of-the-art hospital infrastructure"
    },
    {
      url: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800",
      title: "Compassionate Care",
      description: "Dedicated nursing staff for patient recovery"
    },
    {
      url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      title: "Advanced Technology",
      description: "Latest medical equipment for precise diagnosis"
    },
    {
      url: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800",
      title: "Surgical Excellence",
      description: "World-class operation theaters"
    }
  ];

  return (
    <section id={SectionId.GALLERY} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-secondary-600 font-semibold tracking-wider uppercase text-sm">Global Outreach & Facilities</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2">
              Our Gallery
            </h2>
            <p className="text-lg text-slate-600 mt-4">
              A glimpse into our medical missions, partner facilities, and the care we provide.
            </p>
          </div>
        </div>

        {/* Featured Event Info Header */}
        <div className="bg-primary-50 rounded-3xl p-8 mb-8 border border-primary-100">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Excellence in Healthcare</h3>
              <p className="text-slate-600">From international medical camps to premium hospital care in India.</p>
            </div>
            
            <div className="flex gap-4 md:gap-8 text-sm font-medium text-slate-700">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-primary-600" />
                <span>Est. 2013</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-primary-600" />
                <span>Global Presence</span>
              </div>
              <div className="flex items-center gap-2">
                <ScrollText size={18} className="text-primary-600" />
                <span>Certified Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
          {photos.map((photo, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl shadow-md bg-white aspect-[4/3]">
              <img 
                src={photo.url} 
                alt={photo.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h4 className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {photo.title}
                </h4>
                <p className="text-white/80 text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;