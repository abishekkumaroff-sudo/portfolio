import { useState } from 'react';
import { 
  FolderGit2, ExternalLink, Github, Layers, ArrowUpRight, 
  X, Smartphone, Cpu, Database, ClipboardList, Zap 
} from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'mobile' | 'hardware' | 'db'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Filters mapping
  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'hardware', label: 'IoT & Hardware' },
    { id: 'db', label: 'Database Systems' }
  ] as const;

  const filteredProjects = activeFilter === 'all' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === activeFilter);

  // Dynamic visual layout for mock project images
  const renderProjectVisual = (project: Project) => {
    switch (project.category) {
      case 'mobile':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent-dark/20 to-[#1F1B1F] flex items-center justify-center p-6 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,109,41,0.2),transparent_70%)]" />
            <div className="relative w-40 h-28 rounded-2xl bg-black/40 border border-white/10 flex flex-col justify-between p-4 shadow-2xl animate-float">
              <div className="flex justify-between items-center">
                <Smartphone className="text-primary" size={18} />
                <span className="font-mono text-[8px] text-white/40 tracking-widest uppercase">Flutter App</span>
              </div>
              <div className="text-left">
                <div className="font-display font-black text-white text-base tracking-tight leading-none mb-1">
                  {project.title}
                </div>
                <div className="text-[10px] text-muted-gray truncate font-mono">
                  {project.tagline}
                </div>
              </div>
            </div>
          </div>
        );
      case 'hardware':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent-dark/20 to-[#1F1B1F] flex items-center justify-center p-6 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,109,41,0.15),transparent_70%)]" />
            <div className="relative w-44 h-28 rounded-2xl bg-black/40 border border-white/10 flex flex-col justify-between p-4 shadow-2xl animate-float [animation-delay:1s]">
              <div className="flex justify-between items-center">
                <Cpu className="text-primary" size={18} />
                <span className="font-mono text-[8px] text-white/40 tracking-widest uppercase">Arduino IoT</span>
              </div>
              <div className="text-left">
                <div className="font-display font-black text-white text-base tracking-tight leading-none mb-1">
                  {project.title}
                </div>
                <div className="text-[10px] text-muted-gray truncate font-mono">
                  {project.tagline}
                </div>
              </div>
            </div>
          </div>
        );
      case 'db':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent-dark/20 to-[#1F1B1F] flex items-center justify-center p-6 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,109,41,0.15),transparent_70%)]" />
            <div className="relative w-44 h-28 rounded-2xl bg-black/40 border border-white/10 flex flex-col justify-between p-4 shadow-2xl animate-float">
              <div className="flex justify-between items-center">
                <Database className="text-primary" size={18} />
                <span className="font-mono text-[8px] text-white/40 tracking-widest uppercase">Database</span>
              </div>
              <div className="text-left">
                <div className="font-display font-black text-white text-base tracking-tight leading-none mb-1">
                  {project.title}
                </div>
                <div className="text-[10px] text-muted-gray truncate font-mono">
                  {project.tagline}
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-[#1F1B1F] to-black flex items-center justify-center" />
        );
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-bg-dark border-t border-white/5 overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Selected Works
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Practical Applications<span className="text-primary">.</span>
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4.5 py-2.5 rounded-xl font-display text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-primary text-white shadow-[0_4px_15px_rgba(255,109,41,0.25)]'
                  : 'bg-white/5 hover:bg-white/10 text-muted-gray hover:text-white border border-white/5'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {filteredProjects.map((project) => {
            const isHovered = hoveredCard === project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="glass-panel rounded-2xl border border-white/5 overflow-hidden relative flex flex-col justify-between h-[450px] transition-all duration-300 hover:scale-[1.01] hover:border-primary/20 hover:shadow-[0_12px_45px_rgba(0,0,0,0.5)] group cursor-hover-scale"
                onClick={() => setSelectedProject(project)}
              >
                
                {/* Visual Area */}
                <div className="h-48 relative overflow-hidden bg-black/20 border-b border-white/5">
                  {renderProjectVisual(project)}
                  
                  {/* Hover visual details reveal overlay */}
                  <div className={`absolute inset-0 bg-bg-dark/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-2.5 transition-all duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <span className="p-3 rounded-full bg-primary text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Layers size={20} />
                    </span>
                    <span className="font-display text-xs font-bold text-white tracking-wider uppercase">
                      View System Architecture
                    </span>
                  </div>

                  {/* Top Header details inside card */}
                  <div className="absolute top-4 left-4 flex space-x-2 z-10">
                    <span className="font-mono text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md bg-black/60 border border-white/10 text-primary">
                      {project.date}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md bg-black/60 border border-white/10 text-white/80">
                      {project.role}
                    </span>
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="p-6 flex flex-col justify-between flex-grow text-left">
                  
                  <div>
                    {/* Title */}
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-display text-xl sm:text-2xl font-black text-white tracking-tight group-hover:text-primary transition-colors">
                        {project.title}
                      </h4>
                      <ArrowUpRight size={18} className="text-white/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </div>

                    {/* Tagline / Mini text */}
                    <div className="text-xs font-mono text-primary font-semibold mb-3">
                      {project.tagline}
                    </div>

                    {/* Paragraph */}
                    <p className="text-sm text-muted-gray leading-relaxed font-light line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack & controls */}
                  <div className="mt-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.slice(0, 4).map(t => (
                        <span key={t} className="font-mono text-[9px] font-medium bg-white/5 border border-white/5 px-2 py-1 rounded text-white/70">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="font-mono text-[9px] font-semibold text-primary px-2 py-1">
                          +{project.tech.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Core links quick click */}
                    <div className="flex items-center space-x-3 pt-3 border-t border-white/5 text-xs text-muted-gray font-mono">
                      <span>Click card to inspect implementation</span>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Popup / Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-3xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col animate-float">
            
            {/* Header Visual Bar */}
            <div className="h-10 bg-gradient-to-r from-primary via-accent-dark to-primary/40 flex items-center justify-between px-6 shrink-0">
              <span className="font-mono text-[10px] text-white/80 font-bold uppercase tracking-widest">
                PROJECT METRICS & SYSTEM DIAGRAM
              </span>
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-white/70 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Container */}
            <div className="overflow-y-auto p-6 sm:p-8 text-left space-y-6">
              
              {/* Title Header */}
              <div className="border-b border-white/5 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-[10px] uppercase font-bold bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                      {selectedProject.date}
                    </span>
                    <span className="font-mono text-[10px] uppercase font-bold bg-white/5 text-white/85 px-3 py-1 rounded-full border border-white/10">
                      {selectedProject.role}
                    </span>
                  </div>
                </div>
                <div className="font-display font-semibold text-primary text-sm sm:text-base">
                  {selectedProject.tagline}
                </div>
              </div>

              {/* Descriptive details */}
              <div className="space-y-4">
                <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                  <ClipboardList size={16} className="text-primary" />
                  <span>Engineering Highlights</span>
                </h4>
                
                <ul className="space-y-3 pl-5 list-disc text-sm text-white/80 font-light leading-relaxed">
                  {selectedProject.details.map((detail, dIdx) => (
                    <li key={dIdx}>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Grid */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Zap size={16} className="text-primary" />
                  <span>Technologies & Frameworks utilized</span>
                </h4>
                
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map(t => (
                    <span key={t} className="font-mono text-[10px] font-bold bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-white/90">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons inside popup */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-white/5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>
                
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-display text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-primary/25 cursor-pointer"
                >
                  <ExternalLink size={16} />
                  <span>Project Specs / Live Demo</span>
                </a>
                
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto sm:ml-auto text-muted-gray hover:text-white font-mono text-xs cursor-pointer py-3"
                >
                  Close Specsheet
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
