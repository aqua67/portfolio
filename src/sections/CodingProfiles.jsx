import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { Code2, Terminal, Zap } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { CODING_PROFILES } from '../data/achievements';

const ICONS   = { Github: FiGithub, Linkedin: FiLinkedin, Code2, Terminal, Zap };
const GRADS   = [
  'linear-gradient(135deg,#475569,#1e293b)',
  'linear-gradient(135deg,#2563eb,#1d4ed8)',
  'linear-gradient(135deg,#ea580c,#ca8a04)',
  'linear-gradient(135deg,#7c3aed,#4f46e5)',
  'linear-gradient(135deg,#16a34a,#0d9488)',
];

export default function CodingProfiles() {
  return (
    <section id="coding-profiles">
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 32px' }}>
        <SectionTitle
          eyebrow="Find Me Online"
          title="Coding Profiles"
          subtitle="Active across all major coding platforms — building, solving, and competing."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' }}>
          {CODING_PROFILES.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <motion.a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -7, transition: { duration: 0.2 } }}
                className="glass"
                style={{ padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', textDecoration: 'none', textAlign: 'center' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '13px', background: GRADS[i % GRADS.length], display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {Icon && <Icon size={20} color="#fff" />}
                </div>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 700, color: '#f1f5f9' }}>{p.platform}</p>
                  <p className="mono" style={{ fontSize: '10px', color: '#475569', marginTop: '4px' }}>{p.username}</p>
                </div>
                <span className="mono" style={{ fontSize: '11px', fontWeight: 600, color: '#818cf8', padding: '4px 12px', borderRadius: '99px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.18)' }}>
                  {p.stat}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
