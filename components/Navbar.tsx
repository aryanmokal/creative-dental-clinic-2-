
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
  onNavigate: (page: 'home' | 'services') => void;
  current: 'home' | 'services';
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, onNavigate, current }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', action: () => onNavigate('home'), type: 'page' },
    { name: 'Services', action: () => onNavigate('services'), type: 'page' },
    { name: 'Makeovers', href: '#makeovers', type: 'scroll' },
    { name: 'FAQ', href: '#faq', type: 'scroll' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || current !== 'home' ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div 
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl leading-none ${isScrolled || current !== 'home' ? 'text-blue-900' : 'text-white'}`}>CREATIVE</span>
              <span className={`text-xs font-medium tracking-widest ${isScrolled || current !== 'home' ? 'text-blue-600' : 'text-blue-200'}`}>DENTAL CLINIC</span>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    if (link.type === 'page' && link.action) {
                      link.action();
                    } else if (link.type === 'scroll' && current === 'home') {
                      document.querySelector(link.href!)?.scrollIntoView({ behavior: 'smooth' });
                    } else if (link.type === 'scroll') {
                      onNavigate('home');
                      setTimeout(() => document.querySelector(link.href!)?.scrollIntoView({ behavior: 'smooth' }), 100);
                    }
                  }}
                  className={`px-3 py-2 rounded-md text-sm font-bold transition-colors uppercase tracking-wide ${
                    isScrolled || current !== 'home' ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <a
                href="#appointment"
                className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/40"
              >
                Book Appointment
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${isScrolled || current !== 'home' ? 'text-gray-700' : 'text-white'} p-2`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  setIsOpen(false);
                  if (link.type === 'page' && link.action) link.action();
                  else if (link.type === 'scroll') {
                    if (current !== 'home') onNavigate('home');
                    setTimeout(() => document.querySelector(link.href!)?.scrollIntoView({ behavior: 'smooth' }), 100);
                  }
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-100"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
