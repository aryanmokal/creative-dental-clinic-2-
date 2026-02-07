
import React from 'react';

const ClinicExperience: React.FC = () => {
  const highlights = [
    {
      title: "Digital Scanning",
      desc: "No more messy molds. We use high-precision iTero digital scanners for 3D impressions.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
      tag: "Advanced Tech"
    },
    {
      title: "Premium Patient Care",
      desc: "Ergonomic dental chairs and a calming atmosphere designed for your ultimate comfort.",
      image: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800&auto=format&fit=crop",
      tag: "Comfort"
    },
    {
      title: "Sterilization Lab",
      desc: "International grade multi-level sterilization protocols for your complete safety.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
      tag: "Safety First"
    },
    {
      title: "Modern Diagnostics",
      desc: "Low-radiation digital X-rays and intra-oral cameras for precise diagnosis.",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800&auto=format&fit=crop",
      tag: "Precision"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 italic">The Creative Way</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-gray-900 mb-6 leading-tight">Technology Meets Comfort</h3>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We believe that a visit to the dentist should be stress-free. Our clinic is equipped with global-standard infrastructure to provide Pune with the most advanced dental experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl italic">15+</div>
              <p className="font-bold text-gray-900">Years of Clinical<br/><span className="text-gray-500 font-normal">Excellence</span></p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl italic">24/7</div>
              <p className="font-bold text-gray-900">Emergency Dental<br/><span className="text-gray-500 font-normal">Assistance</span></p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-blue-600/5 rounded-[4rem] -z-10 rotate-3"></div>
          <img 
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop" 
            alt="Advanced Dental Unit" 
            className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl"
          />
          <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 hidden md:block">
            <p className="text-blue-600 font-black text-4xl mb-1 italic tracking-tighter">ISO 9001</p>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Certified Clinic</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((item, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-[2.5rem] bg-gray-100 h-[400px]">
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-transparent flex flex-col justify-end p-8">
              <span className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.tag}
              </span>
              <h4 className="text-white font-bold text-2xl mb-2">{item.title}</h4>
              <p className="text-blue-100 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[3rem] text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        
        <h3 className="text-3xl md:text-5xl font-serif mb-6 relative z-10 italic">"Where Science Meets Artistry"</h3>
        <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10 relative z-10 font-light">
          We don't just treat teeth; we design smiles that change lives. Experience the standard of care you deserve.
        </p>
        <button 
          onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shadow-xl relative z-10"
        >
          Explore Our Digital Clinic
        </button>
      </div>
    </div>
  );
};

export default ClinicExperience;
