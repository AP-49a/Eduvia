import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', style = {}, onClick }) => {
  return (
    <motion.div
      className={`glass-panel ${className}`}
      style={{
        padding: '24px',
        ...style,
      }}
      onClick={onClick}
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      whileTap={onClick ? { scaleX: 1.02, scaleY: 0.98 } : undefined}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
