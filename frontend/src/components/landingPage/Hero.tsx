import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Play, Sparkles, Zap } from 'lucide-react';

const Hero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
      const updateMousePosition = (ev: MouseEvent) => {
        setMousePosition({ x: ev.clientX, y: ev.clientY });
      };
      window.addEventListener('mousemove', updateMousePosition);
      return () => window.removeEventListener('mousemove', updateMousePosition);
    }, []);
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Cursor glow effect */}
    <div 
      className="fixed w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none z-10 transition-all duration-300"
      style={{
        left: mousePosition.x - 192,
        top: mousePosition.y - 192,
      }}
    />
    
    {/* Animated grid background */}
    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
    
    {/* Floating orbs */}
    <div className="absolute inset-0">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32 rounded-full"
          style={{
            background: `radial-gradient(circle, ${
              ['rgba(34, 211, 238, 0.1)', 'rgba(168, 85, 247, 0.1)', 'rgba(236, 72, 153, 0.1)'][i % 3]
            } 0%, transparent 70%)`,
            left: `${20 + i * 20}%`,
            top: `${10 + i * 15}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>

    <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            InBoxPilot
          </h1>
        </div>
        
        <motion.h2 
          className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          AI-Powered Outreach
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            That Gets Replies
          </span>
        </motion.h2>
        
        <motion.p 
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          Send highly personalized cold emails and LinkedIn messages at scale. 
          AI writes, schedules, and follows up automatically to maximize your reply rates.
        </motion.p>
      </motion.div>

      <motion.div 
        className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        <motion.button
          className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-white font-semibold text-lg shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Start Free Trial
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
        </motion.button>
        
        <motion.button
          className="group flex items-center gap-3 px-8 py-4 border border-gray-600 rounded-full text-white font-semibold text-lg hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Play className="w-5 h-5" />
          Watch Demo
          <div className="absolute inset-0 bg-cyan-500/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </motion.div>
    </div>
  </section>
  )
}

export default Hero