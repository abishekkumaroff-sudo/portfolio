import { ArrowUp, Heart, Linkedin, Mail, Phone, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <footer className="relative bg-black/40 border-t border-white/5 pt-16 pb-8 overflow-hidden text-left">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Logo & Narrative Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-display font-bold text-base text-white">
                A
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                {PERSONAL_INFO.name.split(' ')[0]}
                <span className="text-primary">.</span>
              </span>
            </div>
            
            <p className="text-xs text-muted-gray leading-relaxed max-w-sm font-light">
              Crafting state-of-the-art interactive frontends, responsive mobile layouts, and custom database schemas. Guided by rigorous test validation and user-focused design standards.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest">
              Quick Navigation
            </h4>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    const el = document.getElementById(link.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-muted-gray hover:text-primary transition-colors text-left cursor-pointer font-medium py-1"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connected Profiles Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest">
              Network Links
            </h4>
            
            <div className="flex flex-col space-y-2 text-xs">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center space-x-2 text-muted-gray hover:text-white transition-colors"
              >
                <Linkedin size={14} className="text-primary" />
                <span>LinkedIn Directory</span>
                <ExternalLink size={10} className="opacity-40" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center space-x-2 text-muted-gray hover:text-white transition-colors"
              >
                <Mail size={14} className="text-primary" />
                <span>abishekkumar.off@gmail.com</span>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center space-x-2 text-muted-gray hover:text-white transition-colors"
              >
                <Phone size={14} className="text-primary" />
                <span>+91 7339380932</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & scroll-top bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-muted-gray font-mono">
          
          <div>
            © {new Date().getFullYear()} Abishek Kumar P. All Rights Reserved.
          </div>

          <div className="flex items-center space-x-1.5 font-sans">
            <span>Built with precision & passion</span>
            <Heart size={10} className="text-primary animate-pulse" />
          </div>

          {/* Anchor Scroll Top Button */}
          <div>
            <button
              onClick={handleScrollToTop}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-primary hover:text-white border border-white/10 hover:border-transparent transition-all duration-300 flex items-center space-x-1.5 text-xs font-sans font-bold cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-black/40"
            >
              <span>Back To Top</span>
              <ArrowUp size={13} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
