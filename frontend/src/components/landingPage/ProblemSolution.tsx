import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Target, Mail, Clock, Users } from 'lucide-react';

const ProblemSolution = () => {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Stop <span className="text-red-400">Manual</span> Outreach.
            <br />
            Start <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Converting</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Problem Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-center">
              <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-red-400 mb-6">The Problem</h3>
            </div>
            
            <div className="bg-red-950/20 border border-red-500/30 rounded-2xl p-8 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">Writing personalized emails takes hours per prospect</p>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">Generic templates get ignored and low reply rates</p>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">Tracking follow-ups across spreadsheets is chaos</p>
                </div>
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">Missing opportunities while competitors move faster</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Solution Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-center">
              <Target className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-cyan-400 mb-6">Our Solution</h3>
            </div>
            
            <motion.div 
              className="bg-gradient-to-br from-cyan-950/20 to-purple-950/20 border border-cyan-500/30 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">AI writes personalized emails using prospect data</p>
                </div>
                <div className="flex items-start gap-4">
                  <Target className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">Automated follow-up sequences based on engagement</p>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">Unified dashboard for leads, campaigns, and analytics</p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300">10x faster outreach with 3x higher reply rates</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;