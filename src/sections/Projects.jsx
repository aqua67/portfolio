import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import { PROJECTS } from '../data/projects';

const GRAD_MAP = {
  'from-green-500 via-teal-500 to-cyan-500':    { line: 'linear-gradient(90deg,#22c55e,#14b8a6,#06b6d4)', dot: '#14b8a6' },
  'from-blue-500 via-indigo-500 to-purple-500': { line: 'linear-gradient(90deg,#3b82f6,#6366f1,#8b5cf6)', dot: '#6366f1' },
  'from-pink-500 via-purple-500 to-indigo-500': { line: 'linear-gradient(90deg,#ec4899,#a855f7,#6366f1)', dot: '#a855f7' },
};

export default function Projects() {
  return (
    <section id="projects">
      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 40px' }}>
        <SectionTitle
          eyebrow="What I've Built"
          title="Featured Projects"
          subtitle="Real-world applications blending AI, full-stack development, and creative problem-solving."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '18px' }}>
          {PROJECTS.map((p, i) => {
            const g = GRAD_MAP[p.gradient] || { line: 'linear-gradient(90deg,#6366f1,#8b5cf6)', dot: '#6366f1' };
            return (
              <motion.div key={p.id}
                className="card"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -7, transition: { duration: 0.22 } }}
                style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
              >
                {/* accent line */}
                <div style={{ height: '3px', background: g.line }} />

                <div style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                  {/* header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#e2e8f0', lineHeight: 1.35 }}>{p.title}</h3>
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer"
                          style={{ width: '30px', height: '30px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', textDecoration: 'none', transition: 'all 0.15s' }}
                          onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                        ><FiGithub size={13} /></a>
                      )}
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noopener noreferrer"
                          style={{ width: '30px', height: '30px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', textDecoration: 'none', transition: 'all 0.15s' }}
                          onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                        ><FiExternalLink size={13} /></a>
                      )}
                    </div>
                  </div>

                  <p style={{ fontSize: '13px', lineHeight: 1.75, color: '#475569' }}>{p.description}</p>

                  {/* features */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', flex: 1 }}>
                    {p.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: '#475569' }}>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: g.dot, marginTop: '5px', flexShrink: 0 }} />
                        {f}
                      </div>
                    ))}
                  </div>

                  {/* tech */}
                  <div style={{ paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {p.tech.map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
