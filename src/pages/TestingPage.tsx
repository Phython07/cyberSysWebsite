import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, TestTube, Shield, Zap, Bug, CheckCircle, Target } from 'lucide-react';
import AnimatedIcon from '../components/AnimatedIcon';
import TechBackground from '../components/TechBackground';

const TestingPage: React.FC = () => {
  const testingTypes = [
    {
      icon: Shield,
      title: 'Security Testing',
      description: 'Comprehensive security assessments to protect your applications',
      features: ['Vulnerability Assessment', 'Penetration Testing', 'Data Protection', 'Compliance Testing']
    },
    {
      icon: Zap,
      title: 'Performance Testing',
      description: 'Ensure your applications perform under any load condition',
      features: ['Load Testing', 'Stress Testing', 'Scalability Testing', 'Performance Optimization']
    },
    {
      icon: Bug,
      title: 'Functional Testing',
      description: 'Thorough testing of all application features and functionality',
      features: ['Unit Testing', 'Integration Testing', 'System Testing', 'Regression Testing']
    },
    {
      icon: Target,
      title: 'User Acceptance Testing',
      description: 'Validate that your application meets business requirements',
      features: ['UAT Planning', 'Test Case Design', 'User Feedback', 'Business Validation']
    }
  ];

  const benefits = [
    'Reduced bugs in production',
    'Improved user experience',
    'Enhanced security posture',
    'Better performance optimization',
    'Cost-effective bug detection',
    'Compliance assurance'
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
                icon={TestTube} 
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
              Quality Assurance & <span className="text-cyan-400">Testing</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Comprehensive testing services to ensure your applications are secure, performant, and bug-free
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* Testing Types */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testingTypes.map((type, index) => (
              <motion.div
                key={type.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="mb-6">
                  <AnimatedIcon 
                    icon={type.icon} 
                    size={64} 
                    className="text-cyan-400" 
                    delay={index * 0.1} 
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{type.title}</h3>
                <p className="text-gray-300 mb-6">{type.description}</p>
                
                <ul className="space-y-2">
                  {type.features.map((feature, featureIndex) => (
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

      {/* Testing Process */}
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
              Our Testing <span className="text-cyan-400">Methodology</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Test Planning', description: 'Define testing strategy and scope' },
              { step: '02', title: 'Test Design', description: 'Create comprehensive test cases' },
              { step: '03', title: 'Test Execution', description: 'Run tests and document results' },
              { step: '04', title: 'Reporting', description: 'Deliver detailed test reports' }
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
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Professional <span className="text-cyan-400">Testing Matters</span>
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                Professional testing services help identify issues early, reduce costs, 
                and ensure your applications meet the highest quality standards.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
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
              className="grid grid-cols-1 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="bg-gradient-to-r from-red-500 to-pink-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold mb-2">99.9%</h3>
                <p className="text-sm opacity-90">Bug Detection Rate</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-r from-green-500 to-teal-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold mb-2">50%</h3>
                <p className="text-sm opacity-90">Faster Time to Market</p>
              </motion.div>
            </motion.div>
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
              Ensure Quality with <span className="text-cyan-400">Professional Testing</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Don't let bugs reach your users. Get comprehensive testing services today.
            </p>
            
            <Link to="/contact">
              <motion.button 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Testing Quote
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TestingPage;