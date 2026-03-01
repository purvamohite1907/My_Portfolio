import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SectionIconProps {
  Icon: LucideIcon;
  gradient?: string;
  size?: number;
}

export const SectionIcon = ({ Icon, gradient = 'from-primary to-accent', size = 80 }: SectionIconProps) => {
  return (
    <motion.div
      className="relative mx-auto mb-8"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ width: size, height: size }}
    >
      {/* Animated background glow */}
      <motion.div
        className={`absolute inset-0 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-xl`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Icon container */}
      <motion.div
        className={`relative w-full h-full rounded-2xl bg-gradient-to-br ${gradient} p-0.5`}
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <div className="w-full h-full rounded-2xl bg-card dark:bg-card/80 backdrop-blur-xl flex items-center justify-center">
          <Icon size={size * 0.5} className="text-primary" />
        </div>
      </motion.div>
      
      {/* Orbiting particles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent"
          style={{
            top: '50%',
            left: '50%',
          }}
          animate={{
            x: [0, Math.cos((i * 120 * Math.PI) / 180) * (size * 0.7), 0],
            y: [0, Math.sin((i * 120 * Math.PI) / 180) * (size * 0.7), 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "linear",
          }}
        />
      ))}
    </motion.div>
  );
};

export default SectionIcon;
