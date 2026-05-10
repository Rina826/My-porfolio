import { motion } from 'motion/react';

const projects = [
  {
    id: 1,
    title: 'Quantum Finance Dash',
    description: 'Real-time data visualization platform for global asset tracking with military-grade encryption.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQIHx6mmYOgq9XyFPEztYx2PzkhrBcpyXQNN9ZJGMx_DD0KLTA-eBr_Rj2m1DbEAp0SdDBMcx87uiOkzp1dIyjIjREElGKgGxgf_TwaSM0hOGYECG3QIyE2LaETTI29pDjmznhD8iHGe8dc3ZVuOfLI3T4QO23YoSbdOoEqdmF1wYp2YeLa9MDOXZmtocT9aEfNRqTVm-eZsaRKZ88JuFcD_-icxic96fl0wuJVDkiBKzqATfv6P8-8Uchs3UrWzu2EbCvDrjL-HM',
    tags: ['Next.js', 'Web3'],
    colSpan: 'md:col-span-8',
    height: 'h-[500px]',
  },
  {
    id: 2,
    title: 'LuxeHome App',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2n1Ohr6qw5iA5aKxtkk1BKlhayCdqo3xRqU3XXgC9Gw9svBwGb5lQq9NlClA32ibvKZn_6cUD-IVOFw9xB48ADcZPHA94UYHSeKH4Zi7muDgLmS5VXEni_nU0vRN31Xj4PTLQIF5meRJKnpdTTShDz_SP6mLJMPEl3OXXV_Zt1zeBguKJuzIiZbSeywctKDeashDQ1TQdYWk8YRFE0XmaRk0jnxuFqBjoJfw-kVlkYi_2kp23aBAUHYTJf6M4TZNhiXS8Ld8DnSE',
    tags: ['Swift', 'IoT'],
    colSpan: 'md:col-span-4',
    height: 'h-[500px]',
    showButton: true,
  },
  {
    id: 3,
    title: 'Neural Net Visualizer',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzjTxyx1LXKZ0bTOCfJpEck2k2I0ZO6poTU4q6q0ANn6BzVnIqt4wvGISfHmWu5vUcwWoJvRB-eScpl9gqiJZLoAc8v7m-nuVCf7ybf4KNRjCetOlQsLvWCs2UE_h-8VCcZ-05OtfsRwS7PAFz3mWvoZaflj-PjxTrYeIAPamW-WZ855kKtuP3CDKDl5fIebq-jA5GMApOv_RPXfrQNUe0wT6GDs2zCKYt_npdyMGvEyRI4HotBsK09lnSsr-E5n9vzNjhokdEVVE',
    tags: [],
    colSpan: 'md:col-span-4',
    height: 'h-[400px]',
  },
  {
    id: 4,
    title: 'StreetSynth E-com',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVQCh6A1ChCBSvU_IK-fp96SAmHMApCsIGRamDqzgwtukpJkPiFNHqS8Xah83frkG5d8EFUMkig9SV9ZTzuU3d9_2gOW3usdgTUufNl07A4ovDpbSFDT3Smi-kBXQ7qSQiEzSitQNU0p0iU5Jj7oxOXVBL6QFrsUmDt479qsSY6QnxpAB6CYAc86LCHog-3r7ngDPmDroSo8THClKWxgDo-Hd4zZzyVGeBLLf029xZDzBefIhsSPVT74sNebwyPjcXbg_Y_KtlDe8',
    tags: [],
    colSpan: 'md:col-span-8',
    height: 'h-[400px]',
  },
];

const FeaturedWorks = () => {
  return (
    <section id="work" className="py-24 px-8 max-w-[1280px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">Featured Works</h2>
          <p className="text-slate-400 mt-2 font-sans">A curation of high-performance digital products.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full border border-cyan-400/30 text-cyan-400 bg-cyan-400/10 transition-all font-display text-sm font-medium">All</button>
          <button className="px-6 py-2 rounded-full border border-white/10 text-slate-400 hover:bg-white/5 transition-all font-display text-sm font-medium">Web</button>
          <button className="px-6 py-2 rounded-full border border-white/10 text-slate-400 hover:bg-white/5 transition-all font-display text-sm font-medium">Mobile</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`${project.colSpan} ${project.height} group relative overflow-hidden rounded-3xl glass-card`}
          >
            <img 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              src={project.image} 
              alt={project.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
            
            <div className="absolute bottom-0 left-0 p-8 w-full transition-transform duration-300 group-hover:-translate-y-2">
              <div className="flex gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] text-white font-display font-medium uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display font-bold text-2xl text-white">{project.title}</h3>
              {project.description && (
                <p className="text-slate-300 mt-2 max-w-lg font-sans text-sm">{project.description}</p>
              )}
              
              {project.showButton ? (
                <div className="mt-6">
                  <button className="w-full bg-white/10 backdrop-blur-md text-white py-3 rounded-lg font-bold border border-white/20 hover:bg-white/20 transition-colors font-display text-sm">
                    Explore Case
                  </button>
                </div>
              ) : (
                <div className="mt-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <button className="bg-cyan-400 text-slate-950 px-6 py-2 rounded-lg font-bold font-display text-sm">Live Preview</button>
                  <button className="border border-white/20 text-white px-6 py-2 rounded-lg font-bold hover:bg-white/10 transition-colors font-display text-sm">Codebase</button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWorks;
