import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AchievementsServices from './components/AchievementsServices';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingPercent, setLoadingPercent] = useState(0);

  // 1. Sleek Percentage counter on mount
  useEffect(() => {
    const totalDuration = 1000; // 1 second loader
    const intervalTime = 15;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentPercent = Math.min(Math.floor((currentStep / steps) * 100), 100);
      setLoadingPercent(currentPercent);

      if (currentStep >= steps) {
        clearInterval(timer);
        // Subtle delay for the fade animation
        setTimeout(() => {
          setLoading(false);
        }, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#161316] z-9999 flex flex-col items-center justify-center text-white">
        {/* Abstract geometric loading vector */}
        <div className="flex flex-col items-center space-y-6 max-w-sm px-6 w-full text-center">
          
          <div className="relative">
            {/* Spinning decorative ring */}
            <div className="w-16 h-16 rounded-full border border-dashed border-primary/25 animate-[spin_4s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border-t border-r border-primary animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center font-display font-black text-xl text-primary">
              A
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="font-display font-bold text-lg tracking-wider text-white uppercase">
              Abishek Kumar P
            </h2>
            <p className="font-mono text-[9px] text-primary font-bold uppercase tracking-widest">
              Digital Design Architecture Portfolio
            </p>
          </div>

          {/* Loader bar and percent */}
          <div className="w-full space-y-2">
            <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-75"
                style={{ width: `${loadingPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-muted-gray">
              <span>INITIALIZING MODULES</span>
              <span className="text-primary font-bold">{loadingPercent}%</span>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-bg-dark text-white font-sans overflow-x-hidden selection:bg-primary selection:text-white">
      {/* Noise Grain Film Layer */}
      <div className="noise-overlay" />

      {/* Interactive Lag Custom Cursor */}
      <CustomCursor />

      {/* Ambient Drifting Lighting Spheres */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[radial-gradient(circle,rgba(69,48,39,0.2)_0%,transparent_70%)] blur-[150px] pointer-events-none z-0 animate-pulse-slow [animation-delay:4s]" />

      {/* Main Structural Wrapper */}
      <div className="relative z-10">
        
        {/* Navigation bar */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* About & Education Journey Section */}
        <About />

        {/* Skills & Tech stack Matrix */}
        <Skills />

        {/* Projects Showcase & Popups */}
        <Projects />

        {/* Services offerings & milestones */}
        <AchievementsServices />

        {/* Contact Console with Form Validations */}
        <Contact />

        {/* Footer & Back to top shortcuts */}
        <Footer />

      </div>
    </div>
  );
}
