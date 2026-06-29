import { useState } from 'react';
import { GraduationCap, School, BookOpen, Award, Sparkles, BrainCircuit, Target, CheckCircle2 } from 'lucide-react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../data';

export default function About() {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  const stats = [
    { label: 'Academic Standing', value: '7.8 CGPA', desc: 'B.Tech IT Student', icon: GraduationCap, color: 'text-primary' },
    { label: 'Completed Solutions', value: '10+ Apps', desc: 'Web, Mobile & IoT', icon: BrainCircuit, color: 'text-emerald-400' },
    { label: 'Competitions Won', value: '1st Place', desc: 'Ideathon & Tech Fests', icon: Award, color: 'text-yellow-400' },
    { label: 'Hackathons Participated', value: 'SIH 2025', desc: 'Smart India National Hackathon', icon: Sparkles, color: 'text-cyan-400' }
  ];

  const strengths = [
    'Highly Adaptive Learner',
    'Structured Problem Solving',
    'Hardware-Software Integrations',
    'Collaborative Team Player',
    'Robust Testing & QA Mindset',
    'UI/UX Design Fidelity'
  ];

  // Helper to map icon names from data.ts
  const renderEduIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap size={20} className="text-primary" />;
      case 'School':
        return <School size={20} className="text-primary" />;
      case 'BookOpen':
        return <BookOpen size={20} className="text-primary" />;
      default:
        return <GraduationCap size={20} className="text-primary" />;
    }
  };

  return (
    <section id="about" className="relative py-24 bg-bg-dark border-t border-white/5 overflow-hidden">
      {/* Subtle Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Professional Profile
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            About My Journey<span className="text-primary">.</span>
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Top Section: Narrative & Statistics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Left Block: Summary & Career Objectives */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
              
              <h4 className="font-display text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Target size={20} className="text-primary" />
                <span>Executive Summary</span>
              </h4>
              
              <p className="text-white/80 leading-relaxed font-light mb-6">
                {PERSONAL_INFO.summary}
              </p>

              <div className="pt-4 border-t border-white/5">
                <h5 className="font-display text-sm font-semibold text-white mb-3">
                  Key Strengths & Competencies:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {strengths.map((str, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm text-muted-gray">
                      <CheckCircle2 size={15} className="text-primary shrink-0" />
                      <span>{str}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Interactive Statistics Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              const isHovered = hoveredStat === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredStat(idx)}
                  onMouseLeave={() => setHoveredStat(null)}
                  className="glass-panel p-6 rounded-2xl border border-white/5 relative flex flex-col justify-between h-44 transition-all duration-300 hover:scale-[1.03] hover:border-primary/20 hover:shadow-[0_8px_30px_rgba(255,109,41,0.1)]"
                >
                  {/* Floating Blur Light inside card */}
                  <div 
                    className={`absolute inset-0 bg-primary/5 blur-2xl transition-opacity duration-300 pointer-events-none ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`} 
                  />

                  <div className="flex justify-between items-start relative z-10">
                    <span className="font-mono text-xs text-white/40 uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <Icon className={`${stat.color} transition-transform duration-500 ${isHovered ? 'rotate-12 scale-110' : ''}`} size={24} />
                  </div>

                  <div className="mt-4 relative z-10">
                    <div className="font-display text-3xl font-extrabold text-white tracking-tight leading-none mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-gray">
                      {stat.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Section: Education Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h4 className="font-display text-xl font-bold text-white flex items-center justify-center space-x-2">
              <GraduationCap size={22} className="text-primary animate-float" />
              <span>Academic Foundation</span>
            </h4>
            <p className="text-xs text-muted-gray font-mono mt-1">
              Timeline of degrees and formal education
            </p>
          </div>

          {/* Timeline Node List */}
          <div className="relative border-l border-white/10 ml-4 sm:ml-8 pl-8 sm:pl-10 space-y-12">
            {EDUCATION_DATA.map((edu, idx) => (
              <div key={edu.id} className="relative group">
                
                {/* Timeline Circle Bullet */}
                <div className="absolute -left-[53px] sm:-left-[61px] top-1 w-10 h-10 rounded-xl bg-card-dark border-2 border-white/10 group-hover:border-primary flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110 z-10">
                  {renderEduIcon(edu.iconName)}
                </div>

                {/* Timeline Card */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 transition-all duration-300 group-hover:border-primary/25 group-hover:shadow-[0_8px_30px_rgba(255,109,41,0.08)]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                      <span className="font-mono text-xs text-primary font-medium bg-primary/10 px-2.5 py-1 rounded-full">
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-sm font-bold text-white bg-white/5 border border-white/10 px-3 py-1 rounded-lg">
                        {edu.grade}
                      </span>
                    </div>
                  </div>

                  <h5 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">
                    {edu.degree}
                  </h5>

                  <p className="text-sm text-muted-gray font-medium mt-1">
                    {edu.institution}
                  </p>
                  
                  {idx === 0 && (
                    <div className="mt-4 pt-3 border-t border-white/5 text-xs text-muted-gray leading-relaxed font-light">
                      Currently undertaking advanced coursework in database normalization, data structures, mobile application frameworks, and automated system validation procedures.
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
