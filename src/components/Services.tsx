/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Code, 
  TestTube, 
  Rocket, 
  Settings,
  ChevronRight,
  Cloud,
  Database,
  Shield
} from 'lucide-react';
import AnimatedIcon from './AnimatedIcon';

const Services: React.FC = () => {
  const services = [
    {
      icon: BarChart3,
      title: 'Business Analysis & Designing',
      slug: 'business-analysis',
      description: 'Comprehensive business analysis and strategic design solutions to optimize your workflow.',
      features: ['Requirements Analysis', 'UI/UX Design', 'Process Optimization', 'Strategic Planning']
    },
    {
      icon: Code,
      title: 'Development',
      slug: 'development',
      description: 'Full-stack development services using modern technologies and best practices.',
      features: ['Web Applications', 'Mobile Apps', 'Custom Software', 'API Development']
    },
    {
      icon: TestTube,
      title: 'Testing',
      slug: 'testing',
      description: 'Rigorous testing methodologies to ensure your applications are bug-free and performant.',
      features: ['Automated Testing', 'Performance Testing', 'Security Testing', 'User Acceptance Testing']
    },
    {
      icon: Rocket,
      title: 'Production',
      slug: 'production',
      description: 'Seamless deployment and launch of your applications with minimal downtime.',
      features: ['Deployment Strategy', 'Go-Live Support', 'Performance Monitoring', 'Launch Optimization']
    },
    {
      icon: Settings,
      title: 'Maintenance',
      slug: 'maintenance',
      description: 'Ongoing support and maintenance to keep your applications running smoothly.',
      features: ['Bug Fixes', 'Updates & Upgrades', '24/7 Support', 'Performance Optimization']
    },
    {
      icon: Cloud,
      title: 'SaaS Solutions',
      slug: 'saas-solutions',
      description: 'Cloud-based software solutions that scale with your business needs.',
      features: ['Cloud Architecture', 'Multi-tenant Systems', 'Scalable Infrastructure', 'Data Security']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our <span className="text-cyan-500">Services</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            We offer comprehensive technology solutions to transform your business ideas into reality
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <Link to={`/services/${service.slug}`} className="block p-8 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-lg">
                    <AnimatedIcon 
                      icon={service.icon} 
                      size={40} 
                      className="text-white" 
                      delay={index * 0.1} 
                    />
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="ml-auto"
                  >
                    <AnimatedIcon 
                      icon={ChevronRight} 
                      size={24} 
                      className="text-cyan-500" 
                      delay={index * 0.1 + 0.2} 
                    />
                  </motion.div>
                </div>
                
                <motion.h3 
                  className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-cyan-600 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {service.title}
                </motion.h3>
                
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      className="flex items-center text-gray-700"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Link to="/contact">
            <motion.button 
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-2">BOOK NOW</span>
              <AnimatedIcon icon={Rocket} className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;