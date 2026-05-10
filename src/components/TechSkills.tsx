import { motion } from 'motion/react';

const skillsValues = [
  { label: 'Interface Design', value: 95 },
  { label: 'Frontend Development', value: 90 },
  { label: 'Backend Architecture', value: 75 },
  { label: 'Motion Graphics', value: 85 },
];

const TechSkills = () => {
  return (
    <div className="space-y-12">
      <div className="space-y-8">
        {skillsValues.map((skill) => (
          <div key={skill.label}>
            <div className="flex justify-between mb-3">
              <span className="font-display text-sm font-bold text-white uppercase tracking-wider">{skill.label}</span>
              <span className="font-display text-sm font-bold text-cyan-400">{skill.value}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.value}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 rounded-2xl flex items-center gap-4 cursor-default"
        >
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 font-bold font-display">100%</div>
          <span className="text-xs font-display font-bold text-white uppercase tracking-wider">Time management </span>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 rounded-2xl flex items-center gap-4 cursor-default"
        >
          <div className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center text-purple-400 font-bold font-display">100%</div>
          <span className="text-xs font-display font-bold text-white uppercase tracking-wider">Teamwork</span>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 rounded-2xl flex items-center gap-4 cursor-default"
        >
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 font-bold font-display">90%</div>
          <span className="text-xs font-display font-bold text-white uppercase tracking-wider">Communication</span>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 rounded-2xl flex items-center gap-4 cursor-default"
        >
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 font-bold font-display">100%</div>
          <span className="text-xs font-display font-bold text-white uppercase tracking-wider">Responsibility</span>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 rounded-2xl flex items-center gap-4 cursor-default"
        >
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 font-bold font-display">90%</div>
          <span className="text-xs font-display font-bold text-white uppercase tracking-wider">Adaptability</span>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 rounded-2xl flex items-center gap-4 cursor-default"
        >
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 font-bold font-display">80%</div>
          <span className="text-xs font-display font-bold text-white uppercase tracking-wider">Problem solving</span>
        </motion.div>
      </div>
    </div>
  );
};

export default TechSkills;
