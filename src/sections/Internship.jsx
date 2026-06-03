import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { INTERNSHIP } from '../data/achievements';

const BADGE_COLORS = ['#6366f1','#8b5cf6','#06b6d4','#10b981','#f97316'];

export default function Internship() {
  return (
    <section id="internship">
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 32px' }}>
        <SectionTitle eyebrow="Work Experience" title="Internship" />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>

          {/* left */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}
            className="glass g-border" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Briefcase size={20} color="#818cf8" />
              </div>
              <div>
                <p style={{ fontSize: '15px', fontWeight: 700, color: '#f1f5f9' }}>{INTERNSHIP.role}</p>
                <p style={{ fontSize: '13px', color: '#818cf8', marginTop: '4px' }}>{INTERNSHIP.company}</p>
              </div>
            </div>

            <span className="mono" style={{ fontSize: '11px', color: '#475569', padding: '7px 14px', borderRadius: '7px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', alignSelf: 'flex-start' }}>
              {INTERNSHIP.period}
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {INTERNSHIP.responsibilities.map(r => (
                <div key={r} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={14} color="#818cf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.65 }}>{r}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* right */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div className="glass" style={{ padding: '28px' }}>
              <p className="mono" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569', marginBottom: '20px' }}>Technologies</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {INTERNSHIP.tech.map((t, i) => (
                  <span key={t} className="mono" style={{ fontSize: '12px', fontWeight: 500, padding: '5px 12px', borderRadius: '6px', background: `${BADGE_COLORS[i % 5]}12`, border: `1px solid ${BADGE_COLORS[i % 5]}30`, color: BADGE_COLORS[i % 5] }}>{t}</span>
                ))}
              </div>
            </div>

            <div className="glass" style={{ padding: '28px', flex: 1 }}>
              <p style={{ fontSize: '13px', lineHeight: 1.85, color: '#94a3b8' }}>
                Gained hands-on professional experience in{' '}
                <span style={{ color: '#a5b4fc', fontWeight: 600 }}>MERN stack development</span> — designing scalable REST APIs, building responsive React interfaces, and managing MongoDB databases in a real-world production environment.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
