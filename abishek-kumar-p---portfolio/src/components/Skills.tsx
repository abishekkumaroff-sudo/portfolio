import { useState } from 'react';
import { 
  FileCode2, Cpu, Binary, Code, Atom, Palette, 
  Server, Database, Flame, Smartphone, Framer, 
  ShieldCheck, GitBranch, Terminal 
} from 'lucide-react';
import { SKILLS_DATA } from '../data';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(SKILLS_DATA[0].category);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Dynamic Lucide mapping
  const renderSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileCode2':
        return <FileCode2 size={22} />;
      case 'Cpu':
        return <Cpu size={22} />;
      case 'Binary':
        return <Binary size={22} />;
      case 'Code':
        return <Code size={22} />;
      case 'Atom':
        return <Atom size={22} />;
      case 'Palette':
        return <Palette size={22} />;
      case 'Server':
        return <Server size={22} />;
      case 'Database':
        return <Database size={22} />;
      case 'Flame':
        return <Flame size={22} />;
      case 'FlameKindling':
        return <Flame size={22} />; // fallback
      case 'Smartphone':
        return <Smartphone size={22} />;
      case 'Framer':
        return <Framer size={22} />;
      case 'ShieldCheck':
        return <ShieldCheck size={22} />;
      case 'GitBranch':
        return <GitBranch size={22} />;
      default:
        return <Terminal size={22} />;
    }
  };

  const activeGroup = SKILLS_DATA.find(grp => grp.category === activeCategory) || SKILLS_DATA[0];

  return (
    <section id="skills" className="relative py-24 bg-bg-dark/95 border-t border-white/5 overflow-hidden">
      {/* Dynamic Backglow */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            My Tech Stack
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Skills & Expertise<span className="text-primary">.</span>
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto mb-12">
          {SKILLS_DATA.map((group) => (
            <button
              key={group.category}
              onClick={() => setActiveCategory(group.category)}
              className={`px-5 py-3 rounded-xl font-display text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === group.category
                  ? 'bg-primary text-white shadow-[0_4px_20px_rgba(255,109,41,0.25)]'
                  : 'bg-white/5 hover:bg-white/10 text-muted-gray hover:text-white border border-white/5'
              }`}
            >
              {group.category}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid (Active Tab) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {activeGroup.skills.map((skill) => {
            const isHovered = hoveredSkill === skill.name;
            return (
              <div
                key={skill.name}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="glass-panel p-6 rounded-2xl border border-white/5 relative flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:border-primary/25 hover:shadow-[0_8px_35px_rgba(255,109,41,0.1)] group"
              >
                {/* Background light glow on hover */}
                <div 
                  className={`absolute inset-0 bg-primary/5 blur-xl transition-opacity duration-300 pointer-events-none ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`} 
                />

                {/* Skill Title & Icon */}
                <div className="flex items-center space-x-4 mb-6 relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-card-dark border border-white/10 flex items-center justify-center transition-all duration-300 ${
                    isHovered ? 'text-primary border-primary/30 scale-110 rotate-3' : 'text-white/80'
                  }`}>
                    {renderSkillIcon(skill.icon)}
                  </div>
                  <div className="text-left">
                    <h4 className="font-display font-bold text-white text-base group-hover:text-primary transition-colors">
                      {skill.name}
                    </h4>
                    <span className="text-xs text-muted-gray font-mono">
                      Proficiency
                    </span>
                  </div>
                </div>

                {/* Skill Level & Progress bar */}
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-2 font-mono text-xs">
                    <span className="text-muted-gray">Competency</span>
                    <span className="text-white font-semibold">{skill.level}%</span>
                  </div>
                  
                  {/* Progress track */}
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out origin-left shadow-[0_0_8px_rgba(255,109,41,0.6)]"
                      style={{ 
                        width: isHovered ? `${skill.level}%` : '15%',
                        transitionDelay: '100ms'
                      }}
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Certifications or soft skills callout footer in Skills */}
        <div className="mt-16 glass-panel max-w-4xl mx-auto p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-2xl rounded-full pointer-events-none" />
          <div className="text-left sm:max-w-xl relative z-10">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary mb-1">
              Curious & Continuously Evolving
            </h4>
            <p className="text-sm text-white/75 font-light leading-relaxed">
              Actively exploring new paradigms in test automation tools, enterprise relational schemas, and React frameworks to build responsive frontends and fully optimized hardware microservices.
            </p>
          </div>
          <button 
            onClick={() => {
              const projEl = document.getElementById('projects');
              if (projEl) projEl.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 cursor-pointer"
          >
            See skills in action
          </button>
        </div>

      </div>
    </section>
  );
}
