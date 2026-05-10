import { motion } from 'motion/react';
import { Linkedin, Github, Facebook } from 'lucide-react';
import profileImage from '../image/image.png';

const Hero = () => {
  const cvHref = `${import.meta.env.BASE_URL}cv-rina-ho.pdf`;

  return (
    <section id="home" className="min-h-screen flex items-center px-8 pt-24 pb-12 max-w-[1280px] mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-block px-4 py-1 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 text-sm font-display">
            Available for Freelance
          </div>
          <h1 className="font-display font-bold text-6xl lg:text-7xl leading-tight text-white">
            Hello, It's Me <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Rina HO</span>
          </h1>
          <p className="font-sans text-lg text-slate-400 max-w-xl leading-relaxed">
            I'm a web development student with a passion for crafting visually stunning and highly functional websites. With a strong foundation in HTML, CSS, and JavaScript, I specialize in creating responsive designs that provide seamless user experiences across all devices. I'm dedicated to continuous learning and staying up-to-date with the latest industry trends to deliver innovative solutions that exceed client expectations.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex flex-wrap gap-3">
              <motion.a
                href={cvHref}
                download="cv-rina-ho.pdf"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-cyan-400 text-slate-950 px-8 py-4 rounded-xl font-bold font-display"
                aria-label="Download CV"
              >
                Download CV
              </motion.a>
            </div>
            <div className="flex items-center gap-6 px-4">
              <a
                href="#"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)] ring-1 ring-cyan-300/30 hover:bg-cyan-400/20 hover:text-cyan-200 hover:shadow-[0_0_26px_rgba(34,211,238,0.45)] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={28} />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)] ring-1 ring-cyan-300/30 hover:bg-cyan-400/20 hover:text-cyan-200 hover:shadow-[0_0_26px_rgba(34,211,238,0.45)] transition-all"
                aria-label="GitHub"
              >
                <Github size={28} />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)] ring-1 ring-cyan-300/30 hover:bg-cyan-400/20 hover:text-cyan-200 hover:shadow-[0_0_26px_rgba(34,211,238,0.45)] transition-all"
                aria-label="Facebook"
              >
                <Facebook size={28} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-full animate-pulse opacity-20 blur-2xl"></div>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-cyan-400/30 rounded-full"
            />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 p-2 glass-card">
              <a href={profileImage} target="_blank" rel="noreferrer" className="block w-full h-full">
                <img 
                  className="w-full h-full object-cover rounded-full" 
                  src={profileImage} 
                  alt="Alex Rivers" 
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
