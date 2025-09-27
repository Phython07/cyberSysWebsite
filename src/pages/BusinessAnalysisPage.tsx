/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, Target, Users, Lightbulb, CheckCircle, Clock, Award } from 'lucide-react';
import AnimatedIcon from '../components/AnimatedIcon';
import TechBackground from '../components/TechBackground';

const BusinessAnalysisPage: React.FC = () => {
  const features = [
    {
      icon: Target,
      title: 'Requirements Analysis',
      description: 'Comprehensive analysis of your business requirements and objectives'
    },
    {
      icon: Users,
      title: 'Stakeholder Consultation',
      description: 'Engaging with all stakeholders to understand needs and expectations'
    },
    {
      icon: Lightbulb,
      title: 'Strategic Planning',
      description: 'Developing strategic roadmaps for successful project implementation'
    },
    {
      icon: BarChart3,
      title: 'Process Optimization',
      description: 'Identifying and optimizing business processes for maximum efficiency'
    }
  ];

  const benefits = [
    'Reduced project risks and costs',
    'Clear project scope and objectives',
    'Improved stakeholder alignment',
    'Enhanced user experience design',
    'Optimized business processes',
    'Strategic technology recommendations'
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery Phase',
      description: 'Understanding your business, goals, and current challenges'
    },
    {
      step: '02',
      title: 'Analysis & Research',
      description: 'Conducting thorough analysis of requirements and market research'
    },
    {
      step: '03',
      title: 'Design & Planning',
      description: 'Creating wireframes, prototypes, and strategic implementation plans'
    },
    {
      step: '04',
      title: 'Documentation',
      description: 'Delivering comprehensive documentation and recommendations'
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
                icon={BarChart3} 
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
              Business Analysis & <span className="text-cyan-400">Designing</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Transform your business ideas into actionable strategies with our comprehensive 
              analysis and design services
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* Features Section */}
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
              What We <span className="text-cyan-400">Offer</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="mb-4">
                  <AnimatedIcon 
                    icon={feature.icon} 
                    size={48} 
                    className="text-cyan-400" 
                    delay={index * 0.1} 
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Our <span className="text-cyan-400">Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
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
                Why Choose Our <span className="text-cyan-400">Analysis Services?</span>
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                Our business analysis and design services provide the foundation for successful 
                digital transformation, ensuring your projects are built on solid strategic ground.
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
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <Clock className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">2-4 Weeks</h3>
                <p className="text-sm opacity-90">Typical Timeline</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-xl text-white text-center"
                whileHover={{ scale: 1.05 }}
              >
                <Award className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">100%</h3>
                <p className="text-sm opacity-90">Success Rate</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-r from-green-500 to-teal-500 p-6 rounded-xl text-white text-center col-span-2"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold mb-2">R1500</h3>
                <p className="text-sm opacity-90">Starting Price for Basic Analysis</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Business Analysis <span className="text-cyan-400">Pricing</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Basic Analysis',
                price: 'R1,500 - R5,000',
                features: ['Requirements Gathering', 'Basic Wireframes', 'Process Documentation', '1 Week Delivery']
              },
              {
                title: 'Comprehensive Analysis',
                price: 'R5,000 - R15,000',
                features: ['Detailed Requirements', 'UI/UX Design', 'Technical Specifications', '2-3 Weeks Delivery']
              },
              {
                title: 'Enterprise Analysis',
                price: 'R15,000 - R50,000',
                features: ['Full System Design', 'Architecture Planning', 'Risk Assessment', '4-6 Weeks Delivery']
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
    </div>
  );
};

export default BusinessAnalysisPage;