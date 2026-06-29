import { useState } from 'react';
import { 
  Globe, Framer, Smartphone, Database, Trophy, 
  Lightbulb, Award, CheckSquare, ChevronRight 
} from 'lucide-react';
import { SERVICES_DATA, ACHIEVEMENTS_DATA } from '../data';

export default function AchievementsServices() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [hoveredAward, setHoveredAward] = useState<string | null>(null);

  // Dynamic service icon resolver
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Framer':
        return <Framer size={24} className="text-primary" />;
      case 'Globe':
        return <Globe size={24} className="text-primary" />;
      case 'Smartphone':
        return <Smartphone size={24} className="text-primary" />;
      case 'Database':
        return <Database size={24} className="text-primary" />;
      default:
        return <Globe size={24} className="text-primary" />;
    }
  };

  // Dynamic achievement icon resolver
  const renderAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy size={22} className="text-yellow-400" />;
      case 'Lightbulb':
        return <Lightbulb size={22} className="text-cyan-400" />;
      case 'Award':
        return <Award size={22} className="text-emerald-400" />;
      default:
        return <Award size={22} className="text-primary" />;
    }
  };

  return (
    <section className="relative py-24 bg-bg-dark border-t border-white/5 overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] rounded-full bg-accent-dark/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        {/* ================= SERVICES SECTION ================= */}
        <div className="mb-24">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Capabilities
            </h2>
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Professional Offerings<span className="text-primary">.</span>
            </h3>
            <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {SERVICES_DATA.map((service) => {
              const isHovered = hoveredService === service.title;
              return (
                <div
                  key={service.title}
                  onMouseEnter={() => setHoveredService(service.title)}
                  onMouseLeave={() => setHoveredService(null)}
                  className="glass-panel p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between h-[340px] transition-all duration-300 hover:scale-[1.01] hover:border-primary/25 hover:shadow-[0_8px_35px_rgba(255,109,41,0.08)] group"
                >
                  <div 
                    className={`absolute inset-0 bg-primary/5 blur-xl transition-opacity duration-300 pointer-events-none ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`} 
                  />

                  {/* Header part */}
                  <div className="text-left relative z-10">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-card-dark border border-white/10 flex items-center justify-center transition-all duration-300 ${
                        isHovered ? 'border-primary/30 scale-110 rotate-6 text-primary' : 'text-white'
                      }`}>
                        {renderServiceIcon(service.icon)}
                      </div>
                      <h4 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-primary transition-colors">
                        {service.title}
                      </h4>
                    </div>
                    
                    <p className="text-sm text-muted-gray leading-relaxed font-light mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* Feature Bullets inside services */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left pt-4 border-t border-white/5 relative z-10">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-center space-x-2 text-xs text-white/80">
                        <ChevronRight size={13} className="text-primary shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* ================= ACHIEVEMENTS SECTION ================= */}
        <div>
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Milestones
            </h2>
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Achievements & Hackathons<span className="text-primary">.</span>
            </h3>
            <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          {/* Achievements Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {ACHIEVEMENTS_DATA.map((ach) => {
              const isHovered = hoveredAward === ach.title;
              return (
                <div
                  key={ach.title}
                  onMouseEnter={() => setHoveredAward(ach.title)}
                  onMouseLeave={() => setHoveredAward(null)}
                  className="glass-panel p-6 rounded-2xl border border-white/5 relative flex flex-col justify-between h-[240px] text-left transition-all duration-300 hover:scale-[1.03] hover:border-primary/20 hover:shadow-[0_8px_30px_rgba(255,109,41,0.06)]"
                >
                  <div 
                    className={`absolute inset-0 bg-primary/5 blur-2xl transition-opacity duration-300 pointer-events-none ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`} 
                  />

                  {/* Header info */}
                  <div className="relative z-10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                        {ach.year}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-card-dark border border-white/10 flex items-center justify-center">
                        {renderAchievementIcon(ach.icon)}
                      </div>
                    </div>

                    <h4 className="font-display font-bold text-base text-white mb-2 leading-snug">
                      {ach.title}
                    </h4>
                    
                    <p className="text-xs text-muted-gray leading-relaxed font-light">
                      {ach.description}
                    </p>
                  </div>

                  {/* Decorative verify footer inside card */}
                  <div className="pt-3 border-t border-white/5 text-[10px] font-mono text-white/40 flex items-center space-x-1 relative z-10">
                    <CheckSquare size={11} className="text-primary" />
                    <span>Academic verification active</span>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
