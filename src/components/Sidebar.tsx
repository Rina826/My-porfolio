import { motion } from 'motion/react';
import { Home, User, Grid, Zap, History, Mail, Download } from 'lucide-react';
import profileImage from '../image/image.png';

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={20} />, label: 'Home', href: '#home', active: true },
    { icon: <User size={20} />, label: 'About', href: '#about', active: false },
    { icon: <Grid size={20} />, label: 'Projects', href: '#work', active: false },
    { icon: <Zap size={20} />, label: 'Skills', href: '#expertise', active: false },
    { icon: <History size={20} />, label: 'Experience', href: '#story', active: false },
    { icon: <Mail size={20} />, label: 'Contact', href: '#contact', active: false },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-full w-72 fixed right-0 border-l border-white/10 bg-slate-950/95 backdrop-blur-2xl p-6 z-[60] shadow-2xl shadow-cyan-500/20">
      <div className="flex items-center gap-4 mb-12 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cyan-400">
          <a href={profileImage} target="_blank" rel="noreferrer" className="block w-full h-full">
            <img 
              className="w-full h-full object-cover" 
              src={profileImage} 
              alt="Profile" 
            />
          </a>
        </div>
        <div>
          <p className="text-cyan-400 font-black text-xl font-display">Portfolio</p>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-display">Digital Architect</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              item.active 
                ? 'text-cyan-400 bg-cyan-400/10' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="font-display font-medium">{item.label}</span>
          </a>
        ))}
      </div>

      <div className="mt-auto">
        <motion.button
          whileHover={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)' }}
          className="w-full border border-cyan-400 text-cyan-400 font-bold py-3 rounded-lg hover:bg-cyan-400 hover:text-slate-950 transition-all duration-300 flex items-center justify-center gap-2 font-display"
        >
          <Download size={18} />
          Download CV
        </motion.button>
      </div>
    </aside>
  );
};

export default Sidebar;
