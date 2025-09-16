import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown, Mail, Users, BarChart3 } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "7-day trial",
      icon: Sparkles,
      description: "Perfect for freelancers and solo entrepreneurs",
      features: [
        "50 personalized emails/month",
        "Basic AI personalization",
        "Email sequences (3 steps)",
        "Gmail/Outlook integration",
        "Email support",
      ],
      cta: "Start Free Trial",
      popular: false,
      gradient: "from-gray-600 to-gray-700"
    },
    {
      name: "Professional",
      price: "$49",
      period: "/month",
      icon: Zap,
      description: "For growing sales teams and agencies",
      features: [
        "2,000 personalized emails/month",
        "Advanced AI personalization",
        "LinkedIn messaging",
        "Unlimited sequences",
        "A/B testing",
        "CRM integrations",
        "Priority support",
      ],
      cta: "Start Free Trial",
      popular: true,
      gradient: "from-cyan-500 to-purple-600"
    },
    {
      name: "Enterprise",
      price: "$149",
      period: "/month",
      icon: Crown,
      description: "For large teams and organizations",
      features: [
        "10,000+ emails/month",
        "Team collaboration",
        "Custom AI training",
        "Advanced analytics",
        "API access",
        "White-label options",
        "Dedicated success manager",
      ],
      cta: "Contact Sales",
      popular: false,
      gradient: "from-purple-600 to-pink-600"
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
            Simple
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"> Pricing</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Start with a free trial. Scale as your outreach grows. No hidden fees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative ${plan.popular ? 'md:-mt-8' : ''}`}
            >
              <div className={`relative bg-black/60 backdrop-blur-md rounded-3xl p-8 border overflow-hidden h-full ${
                plan.popular 
                  ? 'border-cyan-500/50 shadow-2xl shadow-cyan-500/20' 
                  : 'border-gray-800/50'
              }`}>
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-bold px-6 py-2 rounded-full">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                
                {/* Glowing effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} />
                <div className={`absolute inset-[1px] bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl blur-sm`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <plan.icon className="w-full h-full text-white" />
                  </div>
                  
                  {/* Plan name and price */}
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                  </div>
                  <p className="text-gray-400 mb-8">{plan.description}</p>
                  
                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
                      plan.popular
                        ? `bg-gradient-to-r ${plan.gradient} text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40`
                        : 'bg-gray-800 text-white border border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {plan.cta}
                  </motion.button>
                </div>

                {/* Bottom glow line */}
                {plan.popular && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Free trial notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-cyan-950/30 to-purple-950/30 border border-cyan-500/30 rounded-2xl p-8 max-w-2xl mx-auto backdrop-blur-sm">
            <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">7-Day Free Trial</h3>
            <p className="text-gray-300 mb-6">
              Try OutreachPilot risk-free for 7 days. No credit card required. 
              Cancel anytime during your trial.
            </p>
            <p className="text-sm text-cyan-400">
              ✨ Start sending personalized outreach in under 5 minutes
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;