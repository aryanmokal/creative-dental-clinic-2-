
import React from 'react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '1',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking replacement for missing teeth using titanium biocompatible posts.',
    icon: '🦷',
  },
  {
    id: '2',
    title: 'Teeth Whitening',
    description: 'Professional-grade whitening systems that remove deep stains for a radiant, movie-star smile.',
    icon: '✨',
  },
  {
    id: '3',
    title: 'Invisible Braces',
    description: 'Discreet orthodontic correction using clear aligners (Invisalign) to straighten teeth without metal.',
    icon: '💎',
  },
  {
    id: '4',
    title: 'Root Canal Treatment',
    description: 'Saving damaged teeth with painless, precise RCT procedures using digital apex locators.',
    icon: '🏥',
  },
  {
    id: '5',
    title: 'Pediatric Dentistry',
    description: 'Expert dental care for children in a fun, fear-free environment specialized for milk teeth.',
    icon: '👶',
  },
  {
    id: '6',
    title: 'Smile Designing',
    description: 'Comprehensive aesthetic transformation combining veneers, crowns, and gum contouring.',
    icon: '🎨',
  },
];

interface ServicesProps {
  onSeeMore: () => void;
}

const Services: React.FC<ServicesProps> = ({ onSeeMore }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 italic">Our Expertise</h2>
        <h3 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">World-Class Dental Care</h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We offer the full spectrum of dental treatments under one roof, using advanced technologies for superior results in Pune.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={onSeeMore}
            className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
              <span className="group-hover:text-white transition-colors">{service.icon}</span>
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
              {service.title}
            </h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {service.description}
            </p>
            <button className="text-blue-600 font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform uppercase text-xs tracking-widest">
              Service Details
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
