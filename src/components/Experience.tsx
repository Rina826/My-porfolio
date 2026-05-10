import { motion } from 'motion/react';

const experienceData = [
  {
    period: '2021 - Present',
    role: 'Senior Digital Architect',
    company: 'Cyber Solutions Inc.',
    description: 'Leading the design and development of enterprise-level SaaS platforms, focusing on scalability and high-performance UI components.',
    active: true,
  },
  {
    period: '2019 - 2021',
    role: 'UX Developer',
    company: 'Nexus Studio',
    description: 'Bridged the gap between the design team and engineering, implementing complex motion designs and micro-interactions.',
    active: false,
  },
  {
    period: '2017 - 2019',
    role: 'Junior Web Designer',
    company: 'Creative Flow Agency',
    description: 'Started my journey crafting pixel-perfect landing pages and learning the fundamentals of user-centered design systems.',
    active: false,
  },
];

const Experience = () => {
  return (
    <div className="space-y-12 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10 ml-4 pl-12">
      {experienceData.map((item, index) => (
        <motion.div 
          key={item.period}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Timeline Dot */}
          <div className={`absolute -left-[53px] top-2 w-6 h-6 rounded-full border-4 border-slate-950 transition-colors duration-300 ${
            item.active ? 'bg-cyan-400' : 'bg-white/20 group-hover:bg-cyan-400/50'
          }`} />
          
          <span className={`font-display text-xs font-bold block mb-2 tracking-wider ${
            item.active ? 'text-cyan-400' : 'text-slate-400'
          }`}>
            {item.period}
          </span>
          <h4 className="font-display font-bold text-2xl text-white group-hover:text-cyan-400 transition-colors duration-300">
            {item.role}
          </h4>
          <p className="text-slate-500 text-sm mb-4 font-sans font-medium uppercase tracking-widest">
            {item.company}
          </p>
          <p className="text-slate-400 font-sans leading-relaxed max-w-lg">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default Experience;
