import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, AlertCircle, CheckCircle2, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Field validations
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format';
    }
    
    if (!formData.subject.trim()) newErrors.subject = 'Subject line is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message details are required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      // Reset success banner after some time
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200026 - 1200000); // quick simulation of 1.2s
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <section id="contact" className="relative py-24 bg-bg-dark/95 border-t border-white/5 overflow-hidden">
      {/* Decorative Glow elements */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Get In Touch
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Connect With Me<span className="text-primary">.</span>
          </h3>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Block: Info Cards & Stylized Map */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            <h4 className="font-display text-lg font-bold text-white mb-4">
              Contact Channels
            </h4>

            {/* Direct Cards */}
            <div className="space-y-4">
              
              {/* Mail card */}
              <div className="glass-panel p-4.5 rounded-xl border border-white/5 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-gray uppercase leading-none mb-1">Email Recruiter</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-semibold text-white hover:text-primary transition-colors">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button 
                  onClick={() => handleCopyText(PERSONAL_INFO.email, 'email')}
                  className="p-2 rounded-lg bg-white/5 text-muted-gray hover:text-white transition-colors cursor-pointer"
                  title="Copy Email"
                >
                  {copiedText === 'email' ? <span className="text-[10px] text-primary font-mono font-bold uppercase">Copied</span> : <Copy size={13} />}
                </button>
              </div>

              {/* Phone card */}
              <div className="glass-panel p-4.5 rounded-xl border border-white/5 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-gray uppercase leading-none mb-1">Direct Call</div>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sm font-semibold text-white hover:text-primary transition-colors">
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button 
                  onClick={() => handleCopyText(PERSONAL_INFO.phone, 'phone')}
                  className="p-2 rounded-lg bg-white/5 text-muted-gray hover:text-white transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedText === 'phone' ? <span className="text-[10px] text-primary font-mono font-bold uppercase">Copied</span> : <Copy size={13} />}
                </button>
              </div>

              {/* Location card */}
              <div className="glass-panel p-4.5 rounded-xl border border-white/5 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-gray uppercase leading-none mb-1">Location</div>
                    <span className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Premium Stylized Dark Map Visualizer */}
            <div className="glass-panel p-5 rounded-2xl border border-white/5 overflow-hidden relative h-56 flex flex-col justify-between group">
              {/* Abstract Map Canvas Representation */}
              <div className="absolute inset-0 bg-[#161316] opacity-35" />
              {/* Radial Grids representing latitude/longitude lines */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              
              {/* Radar sonar rings around the Coimbatore marker */}
              <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-primary/20 animate-pulse-slow" />
              <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-primary/10 animate-[pulse-slow_12s_infinite]" />
              
              {/* Center Beacon Marker */}
              <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="w-3.5 h-3.5 rounded-full bg-primary flex items-center justify-center border border-white/20 shadow-[0_0_15px_rgba(255,109,41,0.8)] animate-pulse" />
                <span className="text-[9px] font-mono font-bold text-white bg-black/80 px-2 py-0.5 mt-1 rounded border border-white/10 shadow-md">
                  COIMBATORE (HQ)
                </span>
              </div>

              {/* Top coordinates label */}
              <div className="flex justify-between items-start relative z-10 font-mono text-[9px] text-white/40 uppercase">
                <span>RADAR VECTOR DIAGRAM</span>
                <span>LAT 11.0168° N, LON 76.9558° E</span>
              </div>

              {/* Bottom tag */}
              <div className="flex justify-between items-end relative z-10">
                <span className="font-display text-[10px] font-bold text-white/80">
                  PPG Institute of Technology Region
                </span>
                <span className="font-mono text-[9px] text-primary font-bold bg-primary/10 border border-primary/25 px-2 py-0.5 rounded uppercase">
                  TAMIL NADU, INDIA
                </span>
              </div>
            </div>

          </div>

          {/* Right Block: Complete Contact Form Console */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 text-left relative overflow-hidden">
              {/* Warm decorative edge highlight */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

              <h4 className="font-display text-lg font-bold text-white mb-1">
                Project Intake Console
              </h4>
              <p className="text-xs text-muted-gray mb-6">
                Fill out the secure console below to establish direct contact hooks.
              </p>

              {/* Interactive Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Dual Column: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-muted-gray">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-card-dark border ${
                        errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'
                      } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-primary/25 transition-all`}
                      placeholder="e.g. John Doe"
                    />
                    {errors.name && (
                      <div className="flex items-center space-x-1 text-red-400 text-xs font-mono">
                        <AlertCircle size={12} />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-muted-gray">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-card-dark border ${
                        errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'
                      } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-primary/25 transition-all`}
                      placeholder="e.g. jdoe@company.com"
                    />
                    {errors.email && (
                      <div className="flex items-center space-x-1 text-red-400 text-xs font-mono">
                        <AlertCircle size={12} />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-muted-gray">
                    Message Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-card-dark border ${
                      errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'
                    } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-primary/25 transition-all`}
                    placeholder="e.g. Technical Project / Internship Proposal"
                  />
                  {errors.subject && (
                    <div className="flex items-center space-x-1 text-red-400 text-xs font-mono">
                      <AlertCircle size={12} />
                      <span>{errors.subject}</span>
                    </div>
                  )}
                </div>

                {/* Message Box */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-muted-gray">
                    Brief Project Details / Proposal Specs
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-card-dark border ${
                      errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'
                    } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-primary/25 transition-all resize-none`}
                    placeholder="Provide details of your proposal here..."
                  />
                  {errors.message && (
                    <div className="flex items-center space-x-1 text-red-400 text-xs font-mono">
                      <AlertCircle size={12} />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Success Message Banner */}
                {submitSuccess && (
                  <div className="flex items-start space-x-3 bg-emerald-500/10 border border-emerald-500/25 p-4 rounded-xl text-emerald-400 font-sans text-sm animate-float">
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold">Transmission Successful!</h5>
                      <p className="text-xs text-emerald-300/80 mt-0.5">
                        Your direct hook has been logged. Abishek will review your credentials and follow up promptly.
                      </p>
                    </div>
                  </div>
                )}

                {/* Submit Action CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group py-4 rounded-xl bg-primary hover:bg-primary/95 text-white font-display text-sm font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-[0_4px_20px_rgba(255,109,41,0.2)] hover:shadow-[0_4px_25px_rgba(255,109,41,0.45)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send size={15} className={`transition-transform duration-300 ${isSubmitting ? 'animate-ping' : 'group-hover:translate-x-1 group-hover:-translate-y-0.5'}`} />
                  <span>{isSubmitting ? 'Transmitting Data...' : 'Transmit Message'}</span>
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
