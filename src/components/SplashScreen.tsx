import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 1000); // Wait for exit animation
    }, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="fixed inset-0 z-[9999] bg-brand-ink flex items-center justify-center overflow-hidden"
        >
          {/* Animated Background Orbs */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0.2 }}
            transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute w-[500px] h-[500px] bg-brand-rose rounded-full blur-[120px] -top-20 -left-20"
          />
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 0.8, opacity: 0.15 }}
            transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute w-[600px] h-[600px] bg-brand-pink rounded-full blur-[150px] -bottom-40 -right-40"
          />

          <div className="relative text-center space-y-8 px-6">
            {/* Jewelry-like Sparkle Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 260, 
                damping: 20,
                delay: 0.5 
              }}
              className="flex justify-center"
            >
              <div className="relative">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-brand-rose blur-2xl rounded-full"
                />
                <Sparkles className="w-16 h-16 text-brand-rose relative z-10" />
              </div>
            </motion.div>

            {/* Brand Logo Text */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="flex flex-col items-center"
              >
                <span className="text-4xl md:text-6xl font-serif italic tracking-[0.2em] text-white">Deborah</span>
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: "100px" }}
                  transition={{ delay: 1.5, duration: 1 }}
                  className="h-px bg-brand-rose mt-2"
                />
                <span className="text-[10px] md:text-xs tracking-[0.5em] font-black uppercase text-brand-rose mt-4">Joias Exclusivas</span>
              </motion.div>
            </div>

            {/* Loading Shimmer Bar */}
            <div className="pt-12 flex flex-col items-center gap-4">
              <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-rose to-transparent"
                />
              </div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 2, duration: 1 }}
                className="text-[9px] uppercase tracking-[0.3em] text-white/60 italic"
              >
                Preparando sua experiência de luxo...
              </motion.p>
            </div>
          </div>

          {/* Floating Luxury Elements */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0, 
                  x: Math.random() * 100 - 50 + "%", 
                  y: Math.random() * 100 - 50 + "%" 
                }}
                animate={{ 
                  opacity: [0, 0.3, 0],
                  scale: [0, 1, 0],
                  rotate: [0, 180]
                }}
                transition={{ 
                  duration: 3 + Math.random() * 2, 
                  repeat: Infinity, 
                  delay: Math.random() * 2 
                }}
                className="absolute w-1 h-1 bg-white rounded-full"
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
