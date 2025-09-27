import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Rocket, Server, Monitor, Globe, CheckCircle, Clock } from 'lucide-react';
import AnimatedIcon from '../components/AnimatedIcon';
import TechBackground from '../components/TechBackground';

const ProductionPage: React.FC = () => {
  const deploymentServices = [
    {
      icon: Server,
      title: 'Server Setup & Configuration',
      description: 'Professional server setup and optimization for maximum performance',
      features: ['Cloud Infrastructure', 'Load Balancing', 'SSL Configuration', 'Security Hardening']
    },
    {
      icon: Globe,
      title: 'Domain & DNS Management',
      description: 'Complete domain setup and DNS configuration services',
      features: ['Domain Registration', 'DNS Configuration', 'CDN Setup', 'Email Configuration']
    },
    {
      icon: Monitor,
      title: 'Monitoring & Analytics',
      description: 'Comprehensive monitoring and analytics setup for your applications',
      features: ['Performance Monitoring', 'Error Tracking', 'User Analytics', 'Uptime Monitoring']
    },
    {
      icon: Rocket,
      title: 'Go-Live Support',
      description: '24/7 support during your application launch and beyond',
      features: ['Launch Planning', 'Live Monitoring', 'Immediate Support', 'Performance Optimization']
    }
  ];

  const platforms = [
    'AWS', 'Google Cloud', 'Microsoft Azure', 'DigitalOcean',
    'Vercel', 'Netlify', 'Heroku', 'Custom Servers'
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
                icon={Rocket} 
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
              Production <span className="text-cyan-400">Deployment</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Seamless deployment and launch services to get your applications live with zero downtime
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* Deployment Services */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {deploymentServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="mb-6">
                  <AnimatedIcon 
                    icon={service.icon} 
                    size={64} 
                    className="text-cyan-400" 
                    delay={index * 0.1} 
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      className="flex items-center text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Platforms */}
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
              Deployment <span className="text-cyan-400">Platforms</span>
            </h2>
            <p className="text-gray-300 text-lg">We deploy to all major cloud platforms and hosting providers</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform}
                className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-lg p-6 text-center hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-white font-bold text-lg">{platform}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment Process */}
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
              Deployment <span className="text-cyan-400">Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { step: '01', title: 'Pre-Launch Testing', description: 'Final testing in staging environment' },
              { step: '02', title: 'Infrastructure Setup', description: 'Server and database configuration' },
              { step: '03', title: 'Deployment', description: 'Automated deployment with rollback capability' },
              { step: '04', title: 'Go-Live', description: 'Launch monitoring and immediate support' },
              { step: '05', title: 'Post-Launch', description: 'Performance monitoring and optimization' }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-xl font-bold text-white mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.step}
                </motion.div>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees Section */}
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
                Our <span className="text-cyan-400">Deployment Guarantees</span>
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                We ensure your application launches smoothly with our comprehensive deployment services and guarantees.
              </p>
              
              <div className="space-y-4">
                {[
                  'Zero-downtime deployment',
                  '99.9% uptime guarantee',
                  '24/7 launch support',
                  'Automatic rollback capability',
                  'Performance optimization',
                  'Security best practices'
                ].map((guarantee, index) => (
                  <motion.div
                    key={guarantee}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{guarantee}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="bg-gradient-to-r from-green-500 to-teal-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <Clock className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">24/7</h3>
                <p className="text-sm opacity-90">Launch Support</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold mb-2">99.9%</h3>
                <p className="text-sm opacity-90">Uptime Guarantee</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to <span className="text-cyan-400">Go Live?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let us handle your deployment so you can focus on your business
            </p>
            
            <Link to="/contact">
              <motion.button 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Deployment
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProductionPage;