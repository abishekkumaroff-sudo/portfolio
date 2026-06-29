import { useState, useEffect, useRef, MouseEvent } from 'react';
import { Linkedin, Mail, Phone, Github, ArrowRight, Download, MousePointerClick } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [titleIdx, setTitleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  const titles = PERSONAL_INFO.titles;
  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const PAUSE_DURATION = 2000;

  // 1. Typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullTitle = titles[titleIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText((prev) => prev.slice(0, -1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setTypedText((prev) => currentFullTitle.slice(0, prev.length + 1));
      }, TYPING_SPEED);
    }

    if (!isDeleting && typedText === currentFullTitle) {
      timer = setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, titleIdx, titles]);

  // 2. Mouse parallax effect for the portrait image
  const handleMouseMove = (e: MouseEvent) => {
    if (!heroRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = heroRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Normalize offsets between -1 and 1
    const offsetX = (clientX - centerX) / (width / 2);
    const offsetY = (clientY - centerY) / (height / 2);

    setMouseOffset({
      x: offsetX * 15, // Max 15px displacement
      y: offsetY * 15
    });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const handleResumeClick = () => {
    // Generate simple notification of download, in a premium alert banner or scrolling down to education/contact
    // We can also trigger printing or open mailto. Let's scroll to CV/education summary.
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-bg-dark"
    >
      {/* Decorative Warm Backlighting Blurs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-dark/20 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10 flex flex-col items-center text-center space-y-8">
        
        {/* Accent Label */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary font-medium">
            Available for Internships & Projects
          </span>
        </div>

        {/* Core Name Headings */}
        <div className="space-y-4">
          <h3 className="font-display text-xl md:text-2xl font-light text-muted-gray">
            Hello, I am
          </h3>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-none">
            {PERSONAL_INFO.name}
          </h1>
          
          {/* Animated Typing Role */}
          <div className="h-12 flex items-center justify-center">
            <span className="font-display text-2xl sm:text-3xl text-muted-gray font-medium">
              I am a{' '}
              <span className="text-primary font-semibold border-r-2 border-primary/80 pr-1 animate-pulse">
                {typedText}
              </span>
            </span>
          </div>
        </div>

        {/* Subtitle / Narrative */}
        <p className="text-muted-gray text-base sm:text-lg max-w-2xl font-light leading-relaxed">
          B.Tech Information Technology student at <span className="text-white font-medium">PPG Institute of Technology</span>. Passionate about engineering high-quality interfaces, backend database models, and intelligent cross-platform apps using Flutter, Python, and Node.js.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group px-7 py-4 rounded-xl bg-primary hover:bg-primary/95 text-white font-display text-sm font-semibold tracking-wide flex items-center justify-center space-x-2 shadow-[0_8px_30px_rgba(255,109,41,0.3)] hover:shadow-[0_8px_40px_rgba(255,109,41,0.55)] transition-all duration-300 hover:-translate-y-1 cursor-pointer w-full sm:w-auto"
          >
            <span>Hire Me Now</span>
            <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          
          <button
            onClick={handleResumeClick}
            className="group px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display text-sm font-semibold tracking-wide flex items-center justify-center space-x-2 transition-all duration-300 hover:-translate-y-1 cursor-pointer w-full sm:w-auto"
          >
            <Download size={16} className="text-primary group-hover:-translate-y-0.5 transition-transform duration-300" />
            <span>Explore My Credentials</span>
          </button>
        </div>

        {/* Social Profiles Row */}
        <div className="flex items-center justify-center space-x-4 pt-6">
          <span className="font-mono text-xs text-white/40 uppercase tracking-widest">Connect:</span>
          
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted-gray hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 transform hover:-translate-y-1"
            title="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted-gray hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 transform hover:-translate-y-1"
            title="Send Email"
          >
            <Mail size={18} />
          </a>

          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted-gray hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 transform hover:-translate-y-1"
            title="Call Phone"
          >
            <Phone size={18} />
          </a>
        </div>

      </div>

      {/* Scroll Down Indicator Cue */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-1 z-20">
        <button
          onClick={() => {
            const el = document.getElementById('about');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center group cursor-pointer"
          aria-label="Scroll Down"
        >
          {/* Animated Mouse Body */}
          <div className="w-6 h-10 rounded-full border-2 border-white/20 group-hover:border-primary/50 transition-colors duration-300 flex justify-center p-1.5 mb-1.5">
            <div className="w-1 h-2 rounded-full bg-primary animate-[bounce_1.5s_infinite]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/30 group-hover:text-primary transition-colors duration-300">
            Scroll Down
          </span>
        </button>
      </div>

    </section>
  );
}
