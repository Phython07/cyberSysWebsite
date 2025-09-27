import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface AnimatedIconProps {
  icon: LucideIcon;
  className?: string;
  delay?: number;
  size?: number;
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({ 
  icon: Icon, 
  className = '', 
  delay = 0,
  size = 24
}) => {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
        delay
      }}
      whileHover={{
        scale: 1.3,
        rotate: [0, -10, 10, -10, 0],
        filter: "drop-shadow(0 0 15px rgba(6, 182, 212, 0.8))",
        transition: { 
          duration: 0.6,
          rotate: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 0.5
          }
        }
      }}
      whileTap={{
        scale: 0.9,
        rotate: 180,
        transition: { duration: 0.1 }
      }}
      className={`inline-block ${className}`}
    >
      <motion.div
        animate={{
          filter: [
            'drop-shadow(0 0 5px rgba(6, 182, 212, 0.3))',
            'drop-shadow(0 0 10px rgba(6, 182, 212, 0.6))',
            'drop-shadow(0 0 5px rgba(6, 182, 212, 0.3))'
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Icon 
          size={size} 
          className="w-full h-full" 
        />
      </motion.div>
    </motion.div>
  );
};

export default AnimatedIcon;