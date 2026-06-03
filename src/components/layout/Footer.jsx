import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SOCIAL_LINKS } from '../../data/navigation';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(99,102,241,0.1)', padding: '40px 32px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <p className="mono" style={{ fontSize: '12px', color: '#475569' }}>
          © 2025 <span className="g-text" style={{ fontWeight: 600 }}>Jayanth S S</span> — Built with React & Framer Motion
        </p>
        <div style={{ display: 'flex', gap: '12px' }}>
          {[
            { icon: <FiGithub size={16} />, href: SOCIAL_LINKS.github },
            { icon: <FiLinkedin size={16} />, href: SOCIAL_LINKS.linkedin },
            { icon: <FiMail size={16} />, href: `mailto:${SOCIAL_LINKS.email}` },
          ].map(({ icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
              style={{ color: '#475569', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#818cf8'}
              onMouseLeave={e => e.currentTarget.style.color = '#475569'}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
