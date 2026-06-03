import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { EDUCATION } from '../data/education';

export default function Education() {
  return (
    <section id="education">
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 40px' }}>
        <SectionTitle eyebrow="Academic Background" title="Education" />

        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '15px', top: '14px', bottom: '14px', width: '1px', background: 'linear-gradient(to bottom,rgba(99,102,241,0.6),rgba(139,92,246,0.2),transparent)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {EDUCATION.map((edu, i) => (
              <motion.div key={edu.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', gap: '28px', paddingLeft: '48px', position: 'relative' }}
              >
                {/* dot */}
                <div style={{ position: 'absolute', left: '6px', top: '26px' }}>
                  <motion.div
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.15, type: 'spring', stiffness: 260 }}
                    style={{ width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: edu.current ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'rgba(255,255,255,0.04)', border: edu.current ? 'none' : '1px solid rgba(99,102,241,0.25)', boxShadow: edu.current ? '0 0 18px rgba(99,102,241,0.55)' : 'none' }}
                  >
                    <GraduationCap size={9} color={edu.current ? '#fff' : '#4f5a73'} />
                  </motion.div>
                </div>

                {/* card */}
                <motion.div
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                  className="card-glow"
                  style={{ flex: 1, padding: '24px 28px' }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#e2e8f0', marginBottom: '5px' }}>{edu.institution}</h3>
                      <p style={{ fontSize: '13px', color: '#818cf8', fontWeight: 500 }}>{edu.degree}</p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <p className="mono" style={{ fontSize: '11px', color: '#334155' }}>{edu.period}</p>
                      <p className="mono gt" style={{ fontSize: '13px', fontWeight: 700, marginTop: '4px' }}>{edu.score}</p>
                    </div>
                  </div>
                  {edu.current && (
                    <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <span className="pulse" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }} />
                      <span style={{ fontSize: '12px', color: '#4ade80', fontWeight: 500 }}>Currently Pursuing</span>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
