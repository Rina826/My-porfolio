import { motion } from 'motion/react';

const Navbar = () => {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] rounded-full border border-white/10 bg-slate-950/40 backdrop-blur-xl shadow-[0_0_20px_rgba(0,240,255,0.15)] flex justify-between items-center px-8 py-4 z-50">
      <div className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-display">
        RINA_DEV
      </div>
      <nav className="hidden md:flex gap-8">
        <a className="text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1 text-sm font-display transition-all duration-300" href="#home">Home</a>
        <a className="text-slate-400 font-medium hover:text-cyan-300 transition-all duration-300 text-sm font-display" href="#about">About</a>
        <a className="text-slate-400 font-medium hover:text-cyan-300 transition-all duration-300 text-sm font-display" href="#expertise">Expertise</a>
        <a className="text-slate-400 font-medium hover:text-cyan-300 transition-all duration-300 text-sm font-display" href="#process">Process</a>
        <a className="text-slate-400 font-medium hover:text-cyan-300 transition-all duration-300 text-sm font-display" href="#story">Story</a>
        <a className="text-slate-400 font-medium hover:text-cyan-300 transition-all duration-300 text-sm font-display" href="#contact">Contact</a>
      </nav>
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-purple-500 text-slate-950 font-bold px-6 py-2 rounded-full shadow-[0_0_15px_rgba(0,219,233,0.55)] ring-1 ring-white/10 hover:shadow-[0_0_22px_rgba(0,219,233,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 font-display text-sm"
        aria-label="Hire me (jump to contact section)"
      >
        Hire Me
      </motion.a>
    </header>
  );
};

export default Navbar;
