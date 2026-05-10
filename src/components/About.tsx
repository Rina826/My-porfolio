import { motion } from 'motion/react';
import aboutImage from '../image/ma.jpg';

const About = () => {
  return (
    <section id="about" className="py-24 px-8 max-w-[1280px] mx-auto">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center lg:justify-start"
        >
          <div className="relative w-80 h-80 md:w-[26rem] md:h-[26rem]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/30 via-purple-500/25 to-fuchsia-500/30 blur-2xl" />
            <div className="absolute inset-[-10px] rounded-full border border-white/10" />
            <div className="relative w-full h-full rounded-full p-2">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 opacity-70 blur-[2px]" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 glass-card">
                <a
                  href={aboutImage}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={aboutImage}
                    alt="Rina HO"
                    className="w-full h-full object-cover rounded-full"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Me
            </span>
          </h2>
          <p className="font-display font-semibold text-white/90">Web Developer</p>
          <p className="text-slate-400 leading-relaxed max-w-xl">
            I build clean, modern interfaces with a focus on readability, smooth motion, and
            responsive layouts. I love turning ideas into fast, accessible web experiences
            that look great on every screen.
          </p>
          <p className="text-slate-400 leading-relaxed max-w-xl">
            My stack is centered around HTML, CSS, JavaScript, and React - combined with
            strong UI detail, consistent spacing, and thoughtful micro-interactions.
          </p>

          <div className="pt-2">
            <motion.a
              href="#story"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-purple-500 text-white font-bold font-display shadow-[0_0_18px_rgba(168,85,247,0.45)] hover:shadow-[0_0_26px_rgba(168,85,247,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-shadow"
            >
              See more
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

