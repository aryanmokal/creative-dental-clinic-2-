
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video - High Quality Dental Care Loop */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full opacity-60"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-dentist-examining-a-patient-s-teeth-14115-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="text-left md:w-3/5">
          <h1 className="text-4xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Your <span className="text-blue-300">Best</span> Dental Clinic in Pune.
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl">
            Experience world-class dental care with the latest technology. We specialize in creative dental makeovers and pain-free treatments for your entire family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#appointment"
              className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-500 transition-all shadow-xl hover:shadow-blue-500/50 text-center"
            >
              Start Your Makeover
            </a>
            <a
              href="#services"
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all text-center"
            >
              Explore Services
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  src={`https://picsum.photos/seed/${i + 50}/100/100`}
                  alt="Reviewer"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-white text-sm font-medium">5,000+ Happy Patients in Pune</p>
            </div>
          </div>
        </div>

        {/* AI Generated Doctor Frame */}
        <div className="md:w-2/5 flex justify-center relative">
          <div className="relative group">
            {/* Background "team" image effect */}
            <div className="absolute -inset-4 bg-blue-500/20 blur-2xl rounded-full"></div>
            
            {/* The Main "Doctor" (AI Look) */}
            <div className="relative bg-white p-2 rounded-2xl shadow-2xl border-4 border-blue-400/30 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
                alt="Head Doctor"
                className="w-full h-[450px] object-cover rounded-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-bold text-2xl">Dr. Rahul Kulkarni</h3>
                <p className="text-blue-200">MDS - Implantologist & Cosmetic Dentist</p>
              </div>
            </div>
            
            {/* Secondary floating "team" doctors */}
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden hidden lg:block animate-bounce-slow">
              <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=200&auto=format&fit=crop" alt="Dr Team" className="object-cover w-full h-full" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden hidden lg:block animate-pulse-slow">
              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&auto=format&fit=crop" alt="Dr Team" className="object-cover w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
