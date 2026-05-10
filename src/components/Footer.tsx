const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-slate-950">
      <div className="max-w-[1280px] mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-bold font-display tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          RINA_DEV
        </div>
        <div className="text-slate-500 text-sm font-sans font-medium">
          © 2026 Rina_dev. Engineered for Performance.
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-slate-500 hover:text-purple-400 font-sans font-medium text-sm transition-colors duration-300">LinkedIn</a>
          <a href="#" className="text-slate-500 hover:text-purple-400 font-sans font-medium text-sm transition-colors duration-300">GitHub</a>
          <a href="#" className="text-slate-500 hover:text-purple-400 font-sans font-medium text-sm transition-colors duration-300">Dribbble</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
