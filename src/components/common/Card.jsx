import { motion } from 'framer-motion';
import { scaleIn } from '../../utils/animations';

const Card = ({ children, className = '', hover = true, gradient = false }) => (
  <motion.div
    variants={scaleIn}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
    className={`glass rounded-2xl p-6 ${gradient ? 'gradient-border' : ''} ${className}`}
  >
    {children}
  </motion.div>
);

export default Card;
