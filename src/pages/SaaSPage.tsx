/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Cloud, Users, Zap, Shield, CheckCircle, TrendingUp } from 'lucide-react';
import AnimatedIcon from '../components/AnimatedIcon';
import TechBackground from '../components/TechBackground';

const SaaSPage: React.FC = () => {
  const saasFeatures = [
    {
      icon: Cloud,
      title: 'Cloud-Native Architecture',
      description: 'Built for the cloud with scalability and reliability at its core',
      features: ['Auto-scaling Infrastructure', 'Global CDN', 'Multi-region Deployment', 'Cloud Storage Integration']
    },
    {
      icon: Users,
      title: 'Multi-Tenant System',
      description: 'Secure multi-tenancy with complete data isolation',
      features: ['Tenant Isolation', 'Custom Branding', 'Role-based Access', 'Usage Analytics']
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security with compliance standards',
      features: ['Data Encryption', 'SSO Integration', 'Audit Logs', 'GDPR Compliance']
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized for speed and efficiency at any scale',
      features: ['Fast Loading Times', 'Real-time Updates', 'Caching Strategies', 'Performance Monitoring']
    }
  ];

  const saasTypes = [
    {
      title: 'CRM Solutions',
      description: 'Customer relationship management platforms',
      price: 'From R5000'
    },
    {
      title: 'Project Management',
      description: 'Team collaboration and project tracking tools',
      price: 'From R4000'
    },
    {
      title: 'E-commerce Platforms',
      description: 'Online store and marketplace solutions',
      price: 'From R8000'
    },
    {
      title: 'Learning Management',
      description: 'Educational and training platforms',
      price: 'From R6000'
    },
    {
      title: 'Analytics Dashboards',
      description: 'Business intelligence and reporting tools',
      price: 'From R7000'
    },
    {
      title: 'Custom SaaS',
      description: 'Tailored solutions for your specific needs',
      price: 'Quote on request'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative">
      <TechBackground />
      
      {/* Header */}
      <motion.header 
        className="relative z-10 pt-20 pb-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <AnimatedIcon 
                icon={Cloud} 
                size={80} 
                className="text-cyan-400 mx-auto" 
                delay={0.2}
              />
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              SaaS <span className="text-cyan-400">Solutions</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Scalable Software-as-a-Service platforms built for modern businesses
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* SaaS Features */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {saasFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="mb-6">
                  <AnimatedIcon 
                    icon={feature.icon} 
                    size={64} 
                    className="text-cyan-400" 
                    delay={index * 0.1} 
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 mb-6">{feature.description}</p>
                
                <ul className="space-y-2">
                  {feature.features.map((item, featureIndex) => (
                    <motion.li
                      key={item}
                      className="flex items-center text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SaaS Types */}
      <section className="py-20 bg-black/20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              SaaS <span className="text-cyan-400">Solutions We Build</span>
            </h2>
            <p className="text-gray-300 text-lg">From CRM to custom platforms, we build SaaS solutions for every industry</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {saasTypes.map((type, index) => (
              <motion.div
                key={type.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-bold text-white mb-3">{type.title}</h3>
                <p className="text-gray-300 mb-4">{type.description}</p>
                <div className="text-cyan-400 font-bold text-lg">{type.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              SaaS Development <span className="text-cyan-400">Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery & Planning', description: 'Understanding your business model and requirements' },
              { step: '02', title: 'Architecture Design', description: 'Designing scalable and secure system architecture' },
              { step: '03', title: 'MVP Development', description: 'Building and testing minimum viable product' },
              { step: '04', title: 'Scale & Optimize', description: 'Scaling the platform and optimizing performance' }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.step}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-black/20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Choose Our <span className="text-cyan-400">SaaS Development?</span>
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                We build SaaS platforms that scale with your business, providing the foundation 
                for sustainable growth and recurring revenue.
              </p>
              
              <div className="space-y-4">
                {[
                  'Scalable cloud-native architecture',
                  'Multi-tenant security and isolation',
                  'Subscription and billing integration',
                  'Real-time analytics and reporting',
                  'API-first development approach',
                  'Ongoing maintenance and support'
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="bg-gradient-to-r from-green-500 to-teal-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">10x</h3>
                <p className="text-sm opacity-90">Faster Scaling</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold mb-2">99.9%</h3>
                <p className="text-sm opacity-90">Uptime SLA</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6 rounded-xl text-white text-center col-span-2"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold mb-2">3-6 Months</h3>
                <p className="text-sm opacity-90">Typical Development Timeline</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              SaaS Development <span className="text-cyan-400">Pricing</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'MVP SaaS',
                price: 'R25,000 - R75,000',
                features: ['Basic Multi-tenancy', 'User Authentication', 'Payment Integration', 'Admin Dashboard']
              },
              {
                title: 'Professional SaaS',
                price: 'R75,000 - R200,000',
                features: ['Advanced Features', 'API Integration', 'Analytics Dashboard', 'Mobile App']
              },
              {
                title: 'Enterprise SaaS',
                price: 'R200,000 - R500,000',
                features: ['Custom Architecture', 'Advanced Security', 'White-label Solution', 'Dedicated Support']
              }
            ].map((pricing, index) => (
              <motion.div
                key={pricing.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-bold text-white mb-3">{pricing.title}</h3>
                <div className="text-2xl font-bold text-cyan-400 mb-4">{pricing.price}</div>
                <ul className="space-y-2">
                  {pricing.features.map((feature, featureIndex) => (
                    <li key={feature} className="text-gray-300 text-sm">{feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black/20 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Build Your <span className="text-cyan-400">SaaS Platform?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your SaaS idea and create a scalable solution that grows with your business
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start SaaS Project
                </motion.button>
              </Link>
              <motion.button 
                className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://github.com', '_blank')}
              >
                View SaaS Portfolio
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SaaSPage;