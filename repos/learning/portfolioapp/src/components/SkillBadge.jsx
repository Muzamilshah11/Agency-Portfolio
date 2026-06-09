'use client';

import { motion } from 'framer-motion';

const SkillBadge = ({ skill, category }) => {
  return (
    <motion.div 
      className="bg-white dark:bg-gray-700 rounded-full px-4 py-2 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-600"
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <span className="text-gray-700 dark:text-gray-200 font-medium">{skill}</span>
    </motion.div>
  );
};

export default SkillBadge;