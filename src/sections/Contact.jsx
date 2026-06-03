import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Send, Mail, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import { SOCIAL_LINKS } from '../data/navigation';

const SVC  = 'YOUR_SERVICE_ID';
const TMPL = 'YOUR_TEMPLATE_ID';
const KEY  = 'YOUR_PUBLIC_KEY';

const inputStyle = {
  width: '100%', fontSize: '13px', color: '#e2e8f0',
  padding: '12px 16px', borderRadius: '10px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  outline: 'none', transition: 'border-color 0.2s',
  fontFamily: 'inherit',
};

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      await emailjs.sendForm(SVC, TMPL, formRef.current, KEY);
      setStatus('success');
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch { setStatus('error'); }
  };

  const focus = e => e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)';
  const blur  = e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';

  return (
    <section id="contact">
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
        <SectionTitle
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Open to internships, collaborations, and freelance opportunities."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>

          {/* info */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <div className="glass g-border" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <p style={{ fontSize: '15px', fontWeight: 600, color: '#f1f5f9' }}>Contact Details</p>

              {[
                { Icon: Mail,   label: 'Email',    val: SOCIAL_LINKS.email,  href: `mailto:${SOCIAL_LINKS.email}` },
                { Icon: Phone,  label: 'Phone',    val: SOCIAL_LINKS.phone,  href: `tel:${SOCIAL_LINKS.phone}` },
                { Icon: MapPin, label: 'Location', val: 'Coimbatore, Tamil Nadu', href: null },
              ].map(({ Icon, label, val, href }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={15} color="#818cf8" />
                  </div>
                  <div>
                    <p className="mono" style={{ fontSize: '10px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '3px' }}>{label}</p>
                    {href
                      ? <a href={href} style={{ fontSize: '13px', color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}
                          onMouseEnter={e => e.currentTarget.style.color = '#a5b4fc'}
                          onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                        >{val}</a>
                      : <p style={{ fontSize: '13px', color: '#94a3b8' }}>{val}</p>
                    }
                  </div>
                </div>
              ))}

              <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <p className="mono" style={{ fontSize: '10px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '14px' }}>Social</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {[{ I: FiGithub, href: SOCIAL_LINKS.github, l: 'GitHub' }, { I: FiLinkedin, href: SOCIAL_LINKS.linkedin, l: 'LinkedIn' }].map(({ I, href, l }) => (
                    <motion.a key={l} href={href} target="_blank" rel="noopener noreferrer" aria-label={l}
                      whileHover={{ y: -3 }}
                      style={{ width: '36px', height: '36px', borderRadius: '9px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', transition: 'all 0.2s', textDecoration: 'none' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#a5b4fc'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                    >
                      <I size={15} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass" style={{ padding: '18px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#4ade80', flexShrink: 0, animation: 'pulse 1.5s infinite' }} />
              <p style={{ fontSize: '13px', color: '#94a3b8' }}>
                Currently <span style={{ color: '#f1f5f9', fontWeight: 600 }}>available</span> for internships & projects
              </p>
            </div>
          </motion.div>

          {/* form */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }}>
            <form ref={formRef} onSubmit={onSubmit} className="glass g-border" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input name="name" type="text" placeholder="Your Name" value={form.name} onChange={onChange} required style={inputStyle} onFocus={focus} onBlur={blur} />
                <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={onChange} required style={inputStyle} onFocus={focus} onBlur={blur} />
              </div>
              <input name="subject" type="text" placeholder="Subject" value={form.subject} onChange={onChange} required style={inputStyle} onFocus={focus} onBlur={blur} />
              <textarea name="message" placeholder="Your message..." value={form.message} onChange={onChange} required rows={5} style={{ ...inputStyle, resize: 'none' }} onFocus={focus} onBlur={blur} />

              <button type="submit" disabled={status === 'loading'}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px', borderRadius: '10px', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginTop: '4px' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(99,102,241,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                {status === 'loading'
                  ? <><span style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />Sending...</>
                  : <><Send size={14} />Send Message</>
                }
              </button>

              {status === 'success' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#4ade80', padding: '12px 16px', borderRadius: '9px', background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.2)' }}>
                  <CheckCircle2 size={14} /> Message sent successfully!
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#f87171', padding: '12px 16px', borderRadius: '9px', background: 'rgba(248,113,113,0.06)', border: '1px solid rgba(248,113,113,0.2)' }}>
                  <AlertCircle size={14} /> Something went wrong. Please try again.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
