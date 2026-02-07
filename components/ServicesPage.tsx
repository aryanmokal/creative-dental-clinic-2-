
import React from 'react';

const ServicesPage: React.FC = () => {
  const detailedServices = [
    {
      title: "Dental Implants",
      desc: "Our dental implants serve as the gold standard for tooth replacement. We use high-grade titanium and 3D-guided surgery to ensure 98% success rates. Whether you need a single tooth or a full-mouth restoration (All-on-4), we provide fixed, permanent solutions.",
      features: ["3D Guided Surgery", "Lifetime Warranty", "Natural Esthetics", "Painless Procedure"],
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Teeth Whitening",
      desc: "Get up to 8 shades lighter in just 45 minutes. Our clinic uses Zoom Advanced Laser Whitening which is safer for enamel and provides much longer-lasting results than over-the-counter kits. Perfect for weddings and special occasions.",
      features: ["Immediate Results", "Enamel Safe", "Custom Take-home Kits", "Sensitivity Protection"],
      image: "https://images.unsplash.com/photo-1606811911673-40063bb37422?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Invisible Braces (Invisalign)",
      desc: "Straighten your teeth without anyone noticing. Clear aligners are removable, comfortable, and allow you to eat your favorite foods while your smile improves. We use iTero digital scanners to show you your final result before you even start.",
      features: ["Virtually Invisible", "Removable", "Digital Prediction", "Fewer Office Visits"],
      image: "https://images.unsplash.com/photo-1589131777263-228775276307?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Microscopic Root Canal",
      desc: "Save your natural tooth from extraction. We use rotary endodontics and dental microscopes to perform root canals in a single visit with zero pain. Our precision technology ensures the infection is completely cleared.",
      features: ["Single Visit", "Painless", "Apex Locator Guided", "High Precision"],
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-serif text-blue-900 mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
            At Creative Dental Clinic, we combine medical expertise with artistic precision to deliver dental solutions that don't just look good, but last a lifetime.
          </p>
        </div>

        <div className="space-y-32">
          {detailedServices.map((service, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
              <div className="lg:w-1/2">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-blue-100 rounded-[3rem] -z-10 transition-transform group-hover:rotate-2"></div>
                  <img src={service.image} className="w-full h-[400px] object-cover rounded-[2.5rem] shadow-2xl" alt={service.title} />
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6">
                <h2 className="text-4xl font-serif text-gray-900">{service.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{service.desc}</p>
                <div className="grid grid-cols-2 gap-4">
                  {service.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-sm font-bold text-gray-700">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-blue-200 transition-all hover:-translate-y-1">
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
