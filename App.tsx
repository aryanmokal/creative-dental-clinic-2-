
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ServicesPage from './components/ServicesPage';
import ClinicExperience from './components/ClinicExperience';
import AppointmentForm from './components/AppointmentForm';
import FAQ from './components/FAQ';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'services'>('home');
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle navigation
  const navigateTo = (page: 'home' | 'services') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {!isAppReady && <SplashScreen onComplete={() => setIsAppReady(true)} />}
      
      <div className={`relative min-h-screen transition-all duration-1000 ${isAppReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <Navbar isScrolled={isScrolled} onNavigate={navigateTo} current={currentPage} />
        
        <main>
          {currentPage === 'home' ? (
            <>
              <section id="home">
                <Hero />
              </section>

              {/* Featured Services Bar - Quick Access at the Top */}
              <div className="bg-white py-8 border-b border-gray-100 shadow-sm relative z-20">
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-4 md:gap-12">
                  {['Dental Implants', 'Teeth Whitening', 'Invisible Braces', 'Root Canal', 'Pediatric Dentistry', 'Smile Designing'].map((s) => (
                    <button 
                      key={s}
                      onClick={() => navigateTo('services')}
                      className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-wider"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <section id="services-preview" className="py-20 bg-gray-50">
                <Services onSeeMore={() => navigateTo('services')} />
              </section>

              <section id="experience" className="py-20 bg-white">
                <ClinicExperience />
              </section>

              <section id="appointment" className="py-20 bg-blue-900 text-white">
                <AppointmentForm />
              </section>

              <section id="faq" className="py-20 bg-gray-50">
                <FAQ />
              </section>
            </>
          ) : (
            <ServicesPage />
          )}
        </main>

        <AIAssistant />
        <Footer />
      </div>
    </>
  );
};

export default App;
