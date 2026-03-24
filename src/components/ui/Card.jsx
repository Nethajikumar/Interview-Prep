import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = "", onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className={`glass rounded-2xl p-6 cursor-pointer card-hover ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;
