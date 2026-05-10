import { motion } from 'motion/react';
import { Mail, MapPin, Share2, Github, Terminal } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-8 max-w-[1280px] mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">Initialize Connection</h2>
          <p className="text-slate-400 text-lg leading-relaxed font-sans max-w-md">
            Have a project that requires a premium digital touch? Let's build something exceptional together.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-display uppercase tracking-widest mb-1">Email Me</p>
                <p className="text-white font-bold font-sans">hello@cyberluxe.dev</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-purple-400 group-hover:shadow-[0_0_15px_rgba(192,38,211,0.3)] transition-all">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-display uppercase tracking-widest mb-1">Location</p>
                <p className="text-white font-bold font-sans">Remote / Global</p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <h4 className="font-display text-xs text-slate-500 mb-4 uppercase tracking-[0.2em] font-medium">Connect with me</h4>
            <div className="flex gap-4">
              {[Share2, Github, Terminal].map((Icon, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -3, backgroundColor: 'rgba(34, 211, 238, 0.1)' }}
                  href="#" 
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 rounded-[40px]"
        >
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-display font-bold text-slate-500 uppercase tracking-widest">Your Name</label>
              <input 
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-6 py-4 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all text-white placeholder-slate-600 font-sans" 
                placeholder="John Doe" 
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-display font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
              <input 
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-6 py-4 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all text-white placeholder-slate-600 font-sans" 
                placeholder="john@example.com" 
                type="email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-display font-bold text-slate-500 uppercase tracking-widest">Message</label>
              <textarea 
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-6 py-4 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all resize-none text-white placeholder-slate-600 font-sans min-h-[120px]" 
                placeholder="Briefly describe your project..." 
                rows={4}
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(34, 211, 238, 0.2)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold py-4 rounded-xl font-display transition-all"
            >
              Send Transmission
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
