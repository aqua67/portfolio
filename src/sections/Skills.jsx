import { motion } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle';
import { SKILLS } from '../data/skills';

const ACCENT = {
  'from-blue-500 to-indigo-600':   '#6366f1',
  'from-cyan-500 to-blue-500':     '#06b6d4',
  'from-purple-500 to-pink-500':   '#a855f7',
  'from-green-500 to-teal-500':    '#10b981',
  'from-orange-500 to-red-500':    '#f97316',
  'from-yellow-500 to-orange-500': '#eab308',
  'from-indigo-500 to-purple-600': '#8b5cf6',
};

export default function Skills() {
  return (
    <section id="skills">
      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 40px' }}>
        <SectionTitle
          eyebrow="My Toolkit"
          title="Technical Skills"
          subtitle="Technologies I work with, built through real projects and continuous learning."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: '14px' }}>
          {SKILLS.map((s, i) => {
            const acc = ACCENT[s.color] || '#6366f1';
            return (
              <motion.div key={s.category}
                className="card"
                initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '3px', height: '16px', borderRadius: '2px', background: acc, flexShrink: 0 }} />
                  <span className="mono" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#475569' }}>{s.category}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {s.items.map(sk => (
                    <span key={sk}
                      style={{ fontSize: '12px', fontWeight: 500, padding: '4px 11px', borderRadius: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#64748b', transition: 'all 0.15s', cursor: 'default' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#c7d2fe'; e.currentTarget.style.background = `${acc}14`; e.currentTarget.style.borderColor = `${acc}40`; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
