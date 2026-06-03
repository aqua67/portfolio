import { motion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { CERTIFICATIONS } from '../data/achievements';

export default function Certifications() {
  return (
    <section id="certifications">
      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 40px' }}>
        <SectionTitle
          eyebrow="Continuous Learning"
          title="Certifications"
          subtitle="Professional certifications validating my skills and commitment to growth."
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {CERTIFICATIONS.map((c, i) => (
            <motion.div key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="card-glow"
              style={{ padding: '24px 28px', display: 'flex', alignItems: 'center', gap: '20px' }}
            >
              {/* icon */}
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <BookOpen size={20} color="#fff" />
              </div>

              {/* text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '15px', fontWeight: 600, color: '#e2e8f0', marginBottom: '5px' }}>{c.title}</p>
                <p className="mono" style={{ fontSize: '11px', color: '#6366f1' }}>{c.issuer}</p>
              </div>

              {/* View Certificate button */}
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#a5b4fc', fontSize: '12px', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0 }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.2)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)'; e.currentTarget.style.color = '#a5b4fc'; }}
              >
                <ExternalLink size={12} />
                View
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
