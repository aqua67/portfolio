import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', href, onClick, className = '', icon, ...props }) => {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer';
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105',
    outline: 'border border-indigo-500/50 text-indigo-300 hover:border-indigo-400 hover:bg-indigo-500/10 hover:scale-105',
    ghost: 'text-slate-300 hover:text-white hover:bg-white/5 hover:scale-105',
  };

  const Comp = href ? 'a' : 'button';
  return (
    <motion.div whileTap={{ scale: 0.97 }} className="inline-block">
      <Comp
        href={href}
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {icon && <span>{icon}</span>}
        {children}
      </Comp>
    </motion.div>
  );
};

export default Button;
