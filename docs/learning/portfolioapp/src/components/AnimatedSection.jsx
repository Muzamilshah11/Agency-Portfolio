'use client';

import { motion } from 'framer-motion';

const AnimatedSection = ({ children, className = '', animationType = 'fade' }) => {
  const animations = {
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.6 } }
    },
    fadeUp: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    },
    stagger: {
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1, 
        transition: { 
          staggerChildren: 0.1 
        } 
      }
    }
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={animations[animationType]}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;