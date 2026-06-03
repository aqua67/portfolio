import { motion } from 'framer-motion';
import { Brain, Code2, BarChart3, Eye, MessageSquare, Lightbulb } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { ABOUT_DATA, STATS } from '../data/hero';
import { useCounter } from '../hooks/useAnimations';

const ICONS = { Brain, Code2, BarChart3, Eye, MessageSquare, Lightbulb };

const v = (i) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});

const Stat = ({ value, suffix, label }) => {
  const { count, ref } = useCounter(value);
  return (
    <div ref={ref} className="card" style={{ padding: '28px 16px', textAlign: 'center' }}>
      <p className="mono gt" style={{ fontSize: '2.1rem', fontWeight: 900, lineHeight: 1 }}>{count}{suffix}</p>
      <p style={{ fontSize: '11px', color: '#475569', marginTop: '10px', fontWeight: 500, letterSpacing: '0.04em' }}>{label}</p>
    </div>
  );
};

export default function About() {
  return (
    <section id="about">
      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 40px' }}>
        <SectionTitle eyebrow="Who I Am" title="About Me" />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '24px', alignItems: 'start' }}>

          {/* ── Left ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            <motion.div {...v(0)} className="card-glow" style={{ padding: '32px' }}>
              <p style={{ fontSize: '15px', lineHeight: 1.9, color: '#94a3b8' }}>{ABOUT_DATA.description}</p>
            </motion.div>

            <motion.div {...v(0.1)} className="card" style={{ padding: '28px' }}>
              <p className="mono" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#334155', marginBottom: '20px' }}>Interests</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {ABOUT_DATA.passions.map(({ label, icon }) => {
                  const Icon = ICONS[icon];
                  return (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(99,102,241,0.09)', border: '1px solid rgba(99,102,241,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {Icon && <Icon size={12} color="#818cf8" />}
                      </div>
                      <span style={{ fontSize: '12.5px', color: '#64748b' }}>{label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div {...v(0.2)} className="card" style={{ padding: '28px' }}>
              <p className="mono" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#334155', marginBottom: '20px' }}>Quick Info</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                {[
                  ['Institution', 'Sri Eshwar College of Engineering'],
                  ['Degree',      'B.Tech – AI & Data Science'],
                  ['Batch',       '2024 – 2028'],
                  ['Email',       'jayanth.ss2024aids@sece.ac.in'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', gap: '16px' }}>
                    <span className="mono" style={{ fontSize: '10px', color: '#334155', width: '72px', flexShrink: 0, paddingTop: '2px', letterSpacing: '0.04em' }}>{k}</span>
                    <span style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.5 }}>{v}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <motion.div {...v(0.08)} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {STATS.map(s => <Stat key={s.label} {...s} />)}
            </motion.div>

            <motion.div {...v(0.18)} className="card" style={{ padding: '28px' }}>
              {/* terminal header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', opacity: 0.75 }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b', opacity: 0.75 }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e', opacity: 0.75 }} />
                <span className="mono" style={{ fontSize: '10px', color: '#2d3748', marginLeft: '10px' }}>developer.js</span>
              </div>
              <div className="mono" style={{ fontSize: '12px', lineHeight: 2.1, color: '#4a5568' }}>
                <p><span style={{ color: '#a78bfa' }}>const </span><span style={{ color: '#67e8f9' }}>dev</span><span style={{ color: '#e2e8f0' }}> = {'{'}</span></p>
                <p style={{ paddingLeft: '18px' }}><span style={{ color: '#93c5fd' }}>name</span><span style={{ color: '#e2e8f0' }}>: </span><span style={{ color: '#86efac' }}>"Jayanth S S"</span><span style={{ color: '#64748b' }}>,</span></p>
                <p style={{ paddingLeft: '18px' }}><span style={{ color: '#93c5fd' }}>role</span><span style={{ color: '#e2e8f0' }}>: </span><span style={{ color: '#86efac' }}>"AI & DS Student"</span><span style={{ color: '#64748b' }}>,</span></p>
                <p style={{ paddingLeft: '18px' }}><span style={{ color: '#93c5fd' }}>stack</span><span style={{ color: '#e2e8f0' }}>: </span><span style={{ color: '#64748b' }}>[</span><span style={{ color: '#86efac' }}>"Python"</span><span style={{ color: '#64748b' }}>, </span><span style={{ color: '#86efac' }}>"React"</span><span style={{ color: '#64748b' }}>, </span><span style={{ color: '#86efac' }}>"Node"</span><span style={{ color: '#64748b' }}>],</span></p>
                <p style={{ paddingLeft: '18px' }}><span style={{ color: '#93c5fd' }}>openToWork</span><span style={{ color: '#e2e8f0' }}>: </span><span style={{ color: '#fdba74' }}>true</span></p>
                <p><span style={{ color: '#e2e8f0' }}>{'}'}</span></p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
