import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "The level of detail in the UI system Alex built for us is unprecedented. Truly a cyber-luxe experience that elevated our brand to new heights.",
    author: "Elena Vance",
    role: "CEO, TechCore",
  },
  {
    text: "Fast, efficient, and incredibly creative. Alex doesn't just write code; they engineer digital art. Highly recommended for any premium project.",
    author: "Marcus Thorne",
    role: "Founder, NeoLabs",
  },
  {
    text: "A rare talent that understands both the aesthetic and functional aspects of modern web apps. Our conversion rates spiked after the redesign.",
    author: "Sarah Jenkins",
    role: "Product Lead, Flow",
  },
];

const ClientEchoes = () => {
  return (
    <section className="py-24 px-8 max-w-[1280px] mx-auto bg-slate-950/20">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">Client Echoes</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <motion.div
            key={t.author}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl relative"
          >
            <Quote className="absolute top-6 right-8 text-cyan-400/10" size={64} />
            <p className="text-slate-400 font-sans italic leading-relaxed mb-8 relative z-10">
              "{t.text}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-white/5"></div>
              <div>
                <p className="font-display font-bold text-white">{t.author}</p>
                <p className="text-xs text-slate-500 font-sans uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ClientEchoes;
