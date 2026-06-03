import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useActiveSection } from '../../hooks/useScroll';
import { NAV_LINKS } from '../../data/navigation';

const IDS = ['hero','about','education','skills','projects','internship','achievements','certifications','coding-profiles','contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const { theme, toggle }       = useTheme();
  const active                  = useActiveSection(IDS);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -68 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, height: '64px',
        background: scrolled ? 'rgba(6,7,15,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 40px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Brand */}
        <button onClick={() => go('#hero')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 700, fontSize: '14px', color: '#e2e8f0', letterSpacing: '0.01em' }}>Jayanth S S</span>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#6366f1' }} />
        </button>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="hidden md:flex">
          {NAV_LINKS.map(({ label, href }) => {
            const on = active === href.replace('#', '');
            return (
              <button key={label} onClick={() => go(href)}
                style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: '7px 13px', borderRadius: '8px', fontSize: '13px', fontWeight: 500, color: on ? '#e2e8f0' : '#475569', transition: 'color 0.2s' }}
                onMouseEnter={e => { if (!on) e.currentTarget.style.color = '#94a3b8'; }}
                onMouseLeave={e => { if (!on) e.currentTarget.style.color = '#475569'; }}
              >
                {label}
                {on && (
                  <motion.span layoutId="nav-pill"
                    style={{ position: 'absolute', inset: 0, borderRadius: '8px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', zIndex: -1 }}
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={toggle}
            style={{ background: 'none', border: 'none', cursor: 'pointer', width: '34px', height: '34px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#94a3b8'}
            onMouseLeave={e => e.currentTarget.style.color = '#334155'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button className="md:hidden" onClick={() => setOpen(o => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: '4px' }}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            style={{ background: 'rgba(6,7,15,0.97)', borderTop: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}
          >
            <div style={{ padding: '12px 20px 18px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {NAV_LINKS.map(({ label, href }) => (
                <button key={label} onClick={() => go(href)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: '10px 14px', borderRadius: '8px', fontSize: '14px', color: '#64748b', transition: 'all 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.background = 'rgba(99,102,241,0.07)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'none'; }}
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
