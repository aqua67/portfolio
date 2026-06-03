import { motion } from 'framer-motion';
import { Trophy, Star, Medal, Code2, Zap } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { ACHIEVEMENTS } from '../data/achievements';

const ICONS   = [Trophy, Star, Medal, Code2, Zap];
const ACCENTS = ['#facc15','#4ade80','#60a5fa','#c084fc','#22d3ee'];

export default function Achievements() {
  return (
    <section id="achievements">
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 32px' }}>
        <SectionTitle
          eyebrow="Recognition"
          title="Achievements"
          subtitle="Milestones earned through competitions, hackathons, and consistent problem solving."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {ACHIEVEMENTS.map((a, i) => {
            const Icon   = ICONS[i % ICONS.length];
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <motion.div key={a.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass"
                style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: '11px', background: `${accent}18`, border: `1px solid ${accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={accent} />
                </div>
                <div>
                  <p style={{ fontSize: '15px', fontWeight: 700, color: accent, marginBottom: '6px' }}>{a.title}</p>
                  <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.65 }}>{a.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
