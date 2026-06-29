import { useState, useEffect, useRef } from 'react';
import { Menu, X, FileText, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const lastScrollY = useRef(0);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    // 1. Scroll Progress & Hide/Show logic
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Hide / Show Navbar
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      lastScrollY.current = currentScrollY;
    };

    // 2. Active Section Tracker using Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the mid-viewport
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="h-[3px] bg-primary transition-all duration-75 origin-left"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className="glass-panel mx-4 my-3 rounded-2xl px-6 py-3.5 flex items-center justify-between transition-all duration-300 border border-white/5 shadow-2xl">
        {/* Logo / Name */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center font-display font-bold text-lg text-white shadow-[0_0_15px_rgba(255,109,41,0.4)] transition-transform duration-300 group-hover:rotate-12">
            A
          </div>
          <span className="font-display font-semibold text-lg tracking-tight group-hover:text-primary transition-colors duration-200">
            {PERSONAL_INFO.name.split(' ')[0]}
            <span className="text-primary">.</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative px-4 py-2 font-display text-sm font-medium transition-all duration-200 ${
                activeSection === item.id 
                  ? 'text-primary' 
                  : 'text-muted-gray hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="mailto:abishekkumar.off@gmail.com"
            className="flex items-center space-x-1.5 font-display text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-xl text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <Send size={13} className="text-primary" />
            <span>Hire Me</span>
          </a>
          <button
            onClick={() => {
              const contactSec = document.getElementById('contact');
              if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/95 text-white font-display text-sm font-semibold tracking-tight shadow-[0_4px_20px_rgba(255,109,41,0.25)] hover:shadow-[0_4px_25px_rgba(255,109,41,0.4)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <FileText size={16} />
            <span>Get Resume</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={() => {
              const contactSec = document.getElementById('contact');
              if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
            }}
            className="p-2 rounded-lg bg-primary text-white cursor-pointer"
            aria-label="Get in touch"
          >
            <Send size={16} />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden bg-bg-dark/95 backdrop-blur-xl transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full justify-between px-6 py-24">
          <div className="flex flex-col space-y-6">
            {navItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={`font-display text-3xl font-bold tracking-tight text-left transition-all duration-300 ${
                  isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                } ${activeSection === item.id ? 'text-primary' : 'text-white/60 hover:text-white'}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col space-y-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="glass-panel py-3 rounded-xl flex items-center justify-center space-x-2 text-white text-sm font-semibold transition-all"
            >
              <Send size={16} className="text-primary" />
              <span>Contact Abishek</span>
            </a>
            <div className="text-center font-mono text-[11px] text-muted-gray">
              {PERSONAL_INFO.email}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
