import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { ArrowRight } from 'lucide-react';
import { useTyping } from '../hooks/useAnimations';
import photo from '../assets/photo.jpg';
import { HERO_DATA } from '../data/hero';
import { SOCIAL_LINKS } from '../data/navigation';

const anim = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const typed = useTyping(HERO_DATA.roles);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '68px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* mesh gradient backdrop */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 80% 60% at 10% 20%, rgba(99,102,241,0.09) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 90% 80%, rgba(139,92,246,0.07) 0%, transparent 60%)
        `,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1160px', margin: '0 auto', padding: '80px 40px', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '80px', alignItems: 'center' }}>

          {/* ── Left text ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '600px' }}>

            <motion.p {...anim(0.1)} className="eyebrow">
              AI &amp; Data Science Student
            </motion.p>

            <motion.h1 {...anim(0.2)} className="gt" style={{
              fontSize: 'clamp(3.2rem, 6vw, 5.2rem)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              whiteSpace: 'nowrap',
            }}>
              Jayanth S S
            </motion.h1>

            {/* Typing line */}
            <motion.div {...anim(0.3)} style={{ display: 'flex', alignItems: 'center', gap: '14px', height: '30px' }}>
              <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg,#6366f1,#8b5cf6)', borderRadius: '2px', flexShrink: 0 }} />
              <span style={{ fontSize: '17px', fontWeight: 500, color: '#94a3b8' }}>
                {typed}
                <span className="blink" style={{ display: 'inline-block', width: '2px', height: '1em', background: '#6366f1', marginLeft: '2px', verticalAlign: 'middle' }} />
              </span>
            </motion.div>

            <motion.p {...anim(0.35)} style={{ fontSize: '15px', lineHeight: 1.85, color: '#64748b', maxWidth: '460px' }}>
              {HERO_DATA.tagline}
            </motion.p>

            {/* Tech tags */}
            <motion.div {...anim(0.42)} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {HERO_DATA.techBadges.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div {...anim(0.5)} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px' }}>
              <a href="https://drive.google.com/file/d/1iJe7RsyjgU0O-OrLHHbp1ATR_yfAHhRA/view?usp=drive_link" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 26px', borderRadius: '10px', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', fontSize: '14px', fontWeight: 600, textDecoration: 'none', transition: 'all 0.25s', boxShadow: '0 0 0 rgba(99,102,241,0)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(99,102,241,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 0 rgba(99,102,241,0)'; }}
              >
                <FiDownload size={14} /> View Resume
              </a>
              <a href="https://drive.google.com/uc?export=download&id=1iJe7RsyjgU0O-OrLHHbp1ATR_yfAHhRA" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 26px', borderRadius: '10px', background: 'transparent', border: '1px solid rgba(99,102,241,0.35)', color: '#a5b4fc', fontSize: '14px', fontWeight: 600, textDecoration: 'none', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.6)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)'; e.currentTarget.style.color = '#a5b4fc'; }}
              >
                <FiDownload size={14} /> Download CV
              </a>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 26px', borderRadius: '10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.transform = ''; }}
              >
                Get In Touch <ArrowRight size={13} />
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div {...anim(0.58)} style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '4px' }}>
              <span className="mono" style={{ fontSize: '10px', color: '#2d3748', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Links</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.04)' }} />
              {[
                { icon: <FiGithub size={16} />, href: SOCIAL_LINKS.github, label: 'GitHub' },
                { icon: <FiLinkedin size={16} />, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
                { icon: <FiMail size={16} />, href: `mailto:${SOCIAL_LINKS.email}`, label: 'Email' },
              ].map(({ icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  whileHover={{ y: -3 }}
                  style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', textDecoration: 'none', transition: 'color 0.2s, border-color 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#a5b4fc'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </div>


          {/* ── Right: Photo placeholder ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div style={{ position: 'relative' }}>
              {/* glow */}
              <div style={{ position: 'absolute', inset: '-40px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 70%)', filter: 'blur(24px)', pointerEvents: 'none' }} />
              {/* orbit ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', inset: '-18px', borderRadius: '50%', border: '1px dashed rgba(99,102,241,0.2)', pointerEvents: 'none' }}
              />
              {/* photo frame */}
              <div style={{ width: 'clamp(200px, 24vw, 300px)', height: 'clamp(200px, 24vw, 300px)', borderRadius: '50%', border: '1px solid rgba(99,102,241,0.22)', boxShadow: '0 0 0 6px rgba(99,102,241,0.05), 0 32px 80px rgba(0,0,0,0.5)', background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.06))', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={photo}
                  alt="Jayanth S S"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
              {/* status pill */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="card"
                style={{ position: 'absolute', bottom: '-18px', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: '99px', whiteSpace: 'nowrap', fontSize: '12px', fontWeight: 600, color: '#111827', background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <span className="pulse" style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ade80' }} />
                Open to Opportunities
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}
          style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '22px', height: '34px', borderRadius: '11px', border: '1.5px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', paddingTop: '6px', margin: '0 auto' }}
          >
            <div style={{ width: '3px', height: '7px', borderRadius: '2px', background: '#6366f1' }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
