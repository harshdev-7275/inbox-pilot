import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Send, BarChart3, MessageSquare, Calendar, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Personalization",
      description: "Generate highly personalized emails using prospect data, company info, and recent news for maximum relevance.",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      icon: Send,
      title: "Multi-Channel Outreach",
      description: "Reach prospects via email and LinkedIn with automated sequences that adapt based on engagement.",
      gradient: "from-purple-500 to-pink-600",
    },
    {
      icon: BarChart3,
      title: "Smart Analytics & Insights",
      description: "Track opens, clicks, replies, and conversions with AI-powered insights to optimize your campaigns.",
      gradient: "from-pink-500 to-orange-500",
    },
    {
      icon: MessageSquare,
      title: "Automated Follow-ups",
      description: "Smart sequences that automatically follow up based on prospect behavior and engagement levels.",
      gradient: "from-green-500 to-teal-600",
    },
    {
      icon: Calendar,
      title: "Meeting Scheduling",
      description: "Seamlessly book meetings with interested prospects using integrated calendar scheduling.",
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      icon: Zap,
      title: "CRM Integration",
      description: "Sync with HubSpot, Salesforce, and Pipedrive to keep your sales pipeline updated automatically.",
      gradient: "from-yellow-500 to-red-500",
    },
  ];

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Powerful Features
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Built for Scale
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to run successful outreach campaigns that convert prospects into customers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative bg-black/40 backdrop-blur-md rounded-3xl p-8 border border-gray-800/50 overflow-hidden h-full">
                {/* Glowing border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl`} />
                <div className={`absolute inset-[1px] bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-3xl blur-sm`} />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-white">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Animated lines */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;