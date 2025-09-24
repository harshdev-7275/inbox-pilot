import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Users, BarChart3, Target, ArrowRight, Send } from 'lucide-react';

const DemoPreview = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    { name: 'Campaign Builder', icon: Mail },
    { name: 'Lead Management', icon: Users },
    { name: 'Analytics', icon: BarChart3 },
  ];

  const mockData = [
    {
      title: "AI Campaign Builder",
      metrics: [
        { label: "Emails Generated", value: "1,247", trend: "up" },
        { label: "Personalization Score", value: "94%", trend: "up" },
        { label: "Time Saved", value: "23hrs", trend: "up" },
      ]
    },
    {
      title: "Lead Management",
      metrics: [
        { label: "Active Prospects", value: "2,847", trend: "up" },
        { label: "Qualified Leads", value: "342", trend: "up" },
        { label: "Response Rate", value: "18.5%", trend: "up" },
      ]
    },
    {
      title: "Campaign Analytics",
      metrics: [
        { label: "Open Rate", value: "67%", trend: "up" },
        { label: "Reply Rate", value: "23%", trend: "up" },
        { label: "Meetings Booked", value: "89", trend: "up" },
      ]
    }
  ];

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
            See It In
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"> Action</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Experience the power of AI-driven outreach automation with our interactive dashboard preview
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-black/60 backdrop-blur-xl rounded-3xl border border-gray-800/50 overflow-hidden max-w-5xl mx-auto"
        >
          {/* Tab Navigation */}
          <div className="border-b border-gray-800/50 p-6">
            <div className="relative w-full flex items-center bg-gray-900/50 rounded-2xl p-2">
              {/* Sliding background indicator */}
              <motion.div
                className="absolute bg-gradient-to-r from-cyan-600 to-purple-600 rounded-xl shadow-lg shadow-cyan-500/25"
                initial={false}
                animate={{
                  x: activeTab * (295 / tabs.length) + '%',
                  width: 100 / tabs.length + '%',
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                style={{
                  height: 'calc(100% - 4px)',
                  top: '2px',
                }}
              />
              
              {tabs.map((tab, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className="relative flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 z-10"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  animate={{
                    color: activeTab === index ? '#ffffff' : '#9ca3af',
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    animate={{
                      scale: activeTab === index ? 1.1 : 1,
                      rotate: activeTab === index ? [0, -10, 10, 0] : 0,
                    }}
                    transition={{
                      scale: { duration: 0.2 },
                      rotate: { duration: 0.4, ease: "easeInOut" }
                    }}
                  >
                    <tab.icon className="w-5 h-5" />
                  </motion.div>
                  <span className="relative">
                    {tab.name}
                    {activeTab === index && (
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      />
                    )}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-3xl font-bold mb-8 text-white">
                {mockData[activeTab].title}
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6 w-full items-center">
                {mockData[activeTab].metrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <p className="text-gray-400 text-sm font-medium">{metric.label}</p>
                      <div className={`w-2 h-2 rounded-full ${
                        metric.trend === 'up' ? 'bg-green-400' : 
                        metric.trend === 'down' ? 'bg-red-400' : 'bg-gray-400'
                      }`} />
                    </div>
                    <p className="text-3xl font-bold text-white mb-2">{metric.value}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Send className="w-4 h-4 text-cyan-400" />
                      <span className="text-cyan-400">Trending {metric.trend === 'up' ? '↗' : metric.trend === 'down' ? '↘' : '→'}</span>
                    </div>
                    
                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full text-white font-semibold text-lg shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoPreview;