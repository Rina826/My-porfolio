import { motion } from 'motion/react';
import { ExternalLink, Github, MousePointer2, Terminal, Smartphone, X } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: <MousePointer2 className="text-cyan-400 group-hover:text-cyan-300" size={40} />,
    title: 'UI/UX Design',
    description: 'Creating immersive, glassmorphic interfaces that prioritize user flow and high-end visual aesthetics.',
    colorClass: 'bg-cyan-400/10',
    details: ['Wireframes & prototyping', 'Design systems (Figma)', 'Mobile-first layouts'],
  },
  {
    icon: <Terminal className="text-purple-400 group-hover:text-purple-300" size={40} />,
    title: 'Web Development',
    description: 'Building lightning-fast, responsive web applications using modern stacks like Next.js and Tailwind CSS.',
    colorClass: 'bg-purple-400/10',
    details: ['React + Vite builds', 'SEO & performance basics', 'API integration'],
  },
  {
    icon: <Smartphone className="text-cyan-400 group-hover:text-cyan-300" size={40} />,
    title: 'App Development',
    description: 'Developing cross-platform mobile solutions with smooth animations and robust architectural backbones.',
    colorClass: 'bg-cyan-400/10',
    details: ['Cross-platform UI', 'Micro-interactions', 'App-ready components'],
  },
];

const projects = [
  {
    id: 'portfolio',
    title: 'Cyber Luxe Portfolio',
    subtitle: 'Personal Brand Website',
    description: 'A high-impact portfolio with glassmorphic UI, motion-driven sections, and responsive layouts.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQIHx6mmYOgq9XyFPEztYx2PzkhrBcpyXQNN9ZJGMx_DD0KLTA-eBr_Rj2m1DbEAp0SdDBMcx87uiOkzp1dIyjIjREElGKgGxgf_TwaSM0hOGYECG3QIyE2LaETTI29pDjmznhD8iHGe8dc3ZVuOfLI3T4QO23YoSbdOoEqdmF1wYp2YeLa9MDOXZmtocT9aEfNRqTVm-eZsaRKZ88JuFcD_-icxic96fl0wuJVDkiBKzqATfv6P8-8Uchs3UrWzu2EbCvDrjL-HM',
    tags: ['React', 'Tailwind', 'Vite'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'dashboard',
    title: 'Insight Dashboard',
    subtitle: 'Data Visualization',
    description: 'Interactive charts and analytics with clean UI components and smooth transitions.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzjTxyx1LXKZ0bTOCfJpEck2k2I0ZO6poTU4q6q0ANn6BzVnIqt4wvGISfHmWu5vUcwWoJvRB-eScpl9gqiJZLoAc8v7m-nuVCf7ybf4KNRjCetOlQsLvWCs2UE_h-8VCcZ-05OtfsRwS7PAFz3mWvoZaflj-PjxTrYeIAPamW-WZ855kKtuP3CDKDl5fIebq-jA5GMApOv_RPXfrQNUe0wT6GDs2zCKYt_npdyMGvEyRI4HotBsK09lnSsr-E5n9vzNjhokdEVVE',
    tags: ['TypeScript', 'Charts'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'ecommerce',
    title: 'StreetSynth Shop',
    subtitle: 'E-commerce UI',
    description: 'Product listing, cart, and checkout UI with modern styling and accessibility basics.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVQCh6A1ChCBSvU_IK-fp96SAmHMApCsIGRamDqzgwtukpJkPiFNHqS8Xah83frkG5d8EFUMkig9SV9ZTzuU3d9_2gOW3usdgTUufNl07A4ovDpbSFDT3Smi-kBXQ7qSQiEzSitQNU0p0iU5Jj7oxOXVBL6QFrsUmDt479qsSY6QnxpAB6CYAc86LCHog-3r7ngDPmDroSo8THClKWxgDo-Hd4zZzyVGeBLLf029xZDzBefIhsSPVT74sNebwyPjcXbg_Y_KtlDe8',
    tags: ['UI', 'Components'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'landing',
    title: 'Luxe Landing',
    subtitle: 'Marketing Page',
    description: 'A bold landing page with hero visuals, feature sections, and conversion-first layout.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2n1Ohr6qw5iA5aKxtkk1BKlhayCdqo3xRqU3XXgC9Gw9svBwGb5lQq9NlClA32ibvKZn_6cUD-IVOFw9xB48ADcZPHA94UYHSeKH4Zi7muDgLmS5VXEni_nU0vRN31Xj4PTLQIF5meRJKnpdTTShDz_SP6mLJMPEl3OXXV_Zt1zeBguKJuzIiZbSeywctKDeashDQ1TQdYWk8YRFE0XmaRk0jnxuFqBjoJfw-kVlkYi_2kp23aBAUHYTJf6M4TZNhiXS8Ld8DnSE',
    tags: ['Design', 'Responsive'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'ui-kit',
    title: 'Glass UI Kit',
    subtitle: 'Design System',
    description: 'Reusable components with consistent spacing, typography, and interactive states.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzjTxyx1LXKZ0bTOCfJpEck2k2I0ZO6poTU4q6q0ANn6BzVnIqt4wvGISfHmWu5vUcwWoJvRB-eScpl9gqiJZLoAc8v7m-nuVCf7ybf4KNRjCetOlQsLvWCs2UE_h-8VCcZ-05OtfsRwS7PAFz3mWvoZaflj-PjxTrYeIAPamW-WZ855kKtuP3CDKDl5fIebq-jA5GMApOv_RPXfrQNUe0wT6GDs2zCKYt_npdyMGvEyRI4HotBsK09lnSsr-E5n9vzNjhokdEVVE',
    tags: ['Tailwind', 'Tokens'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'mobile-app',
    title: 'Mobile Prototype',
    subtitle: 'App UI',
    description: 'Clean mobile screens with micro-interactions and a modern visual hierarchy.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2n1Ohr6qw5iA5aKxtkk1BKlhayCdqo3xRqU3XXgC9Gw9svBwGb5lQq9NlClA32ibvKZn_6cUD-IVOFw9xB48ADcZPHA94UYHSeKH4Zi7muDgLmS5VXEni_nU0vRN31Xj4PTLQIF5meRJKnpdTTShDz_SP6mLJMPEl3OXXV_Zt1zeBguKJuzIiZbSeywctKDeashDQ1TQdYWk8YRFE0XmaRk0jnxuFqBjoJfw-kVlkYi_2kp23aBAUHYTJf6M4TZNhiXS8Ld8DnSE',
    tags: ['UI/UX', 'Motion'],
    liveUrl: '#',
    codeUrl: '#',
  },
];

const Expertise = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;

  return (
    <section id="expertise" className="py-24 px-8 max-w-[1280px] mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">Expertise & Services</h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.button
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            layout
            type="button"
            aria-expanded={activeIndex === index}
            onClick={() => setActiveIndex((prev) => (prev === index ? null : index))}
            className="glass-card p-10 rounded-3xl group text-left cursor-pointer relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/10 via-transparent to-purple-500/10" />
              <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-cyan-400/10 blur-2xl" />
              <div className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-purple-500/10 blur-2xl" />
            </div>
            <div
              className={`w-16 h-16 rounded-2xl ${service.colorClass} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
            >
              {service.icon}
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-4">{service.title}</h3>
            <p className="text-slate-400 leading-relaxed">{service.description}</p>

            {activeIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.25 }}
                className="mt-6"
              >
                <div className="h-px w-full bg-white/10 mb-5" />
                <ul className="space-y-2 text-slate-300/90 font-sans text-sm">
                  {service.details.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-xs font-display tracking-wide text-cyan-300/90">Click again to close</div>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="mt-20">
        <div className="text-center mb-12 space-y-4">
          <h3 className="font-display text-4xl lg:text-5xl font-bold text-white">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Projects</span>
          </h3>
          <p className="text-slate-400 font-sans">Hover to preview. Click to view details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setActiveProjectId(project.id)}
              className="group relative overflow-hidden rounded-3xl glass-card text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
              aria-label={`Open project: ${project.title}`}
            >
              <div className="aspect-[16/10] w-full">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 p-7 w-full transition-transform duration-300 group-hover:-translate-y-1">
                <div className="text-xs font-display tracking-widest text-cyan-300/90 uppercase">{project.subtitle}</div>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <h4 className="font-display font-bold text-xl text-white">{project.title}</h4>
                  <span className="text-slate-300/80 text-xs font-display opacity-0 group-hover:opacity-100 transition-opacity">
                    Click
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] text-white font-display font-medium uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {activeProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center px-6 py-10 bg-slate-950/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Project details"
          onClick={() => setActiveProjectId(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl glass-card rounded-3xl overflow-hidden border border-white/10"
          >
            <div className="relative">
              <img className="w-full h-[320px] object-cover" src={activeProject.image} alt={activeProject.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveProjectId(null)}
                className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              <div className="text-xs font-display tracking-widest text-cyan-300/90 uppercase">{activeProject.subtitle}</div>
              <h4 className="mt-2 font-display font-bold text-3xl text-white">{activeProject.title}</h4>
              <p className="mt-3 text-slate-300 leading-relaxed">{activeProject.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] text-white font-display font-medium uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={activeProject.liveUrl}
                  className="inline-flex items-center justify-center gap-2 bg-cyan-400 text-slate-950 px-6 py-3 rounded-xl font-bold font-display text-sm hover:brightness-110 transition"
                >
                  <ExternalLink size={18} />
                  Live Preview
                </a>
                <a
                  href={activeProject.codeUrl}
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors font-display text-sm"
                >
                  <Github size={18} />
                  Codebase
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Expertise;
