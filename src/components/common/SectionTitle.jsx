import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      style={{ textAlign: 'center', marginBottom: '72px' }}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="eyebrow" style={{ marginBottom: '16px' }}>{eyebrow}</p>
      <h2 className="gt" style={{
        fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)',
        fontWeight: 800,
        letterSpacing: '-0.025em',
        lineHeight: 1.15,
        marginBottom: subtitle ? '14px' : 0,
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          color: '#64748b',
          fontSize: '15px',
          lineHeight: 1.75,
          maxWidth: '480px',
          margin: '0 auto',
        }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
