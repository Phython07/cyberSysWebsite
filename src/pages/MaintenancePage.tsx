import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Settings, Shield, Clock, AlertTriangle, CheckCircle, Wrench, Monitor } from 'lucide-react';
import AnimatedIcon from '../components/AnimatedIcon';
import TechBackground from '../components/TechBackground';

const MaintenancePage: React.FC = () => {
  const features = [
    {
      icon: Monitor,
      title: "24/7 System Monitoring",
      description: "Continuous monitoring of your applications and infrastructure to detect issues before they impact users."
    },
    {
      icon: Shield,
      title: "Security Updates",
      description: "Regular security patches and updates to keep your systems protected against the latest threats."
    },
    {
      icon: Wrench,
      title: "Performance Optimization",
      description: "Ongoing performance tuning and optimization to ensure your applications run at peak efficiency."
    },
    {
      icon: CheckCircle,
      title: "Bug Fixes & Updates",
      description: "Quick resolution of bugs and implementation of feature updates to improve user experience."
    },
    {
      icon: Clock,
      title: "Scheduled Maintenance",
      description: "Planned maintenance windows to perform updates and improvements with minimal downtime."
    },
    {
      icon: AlertTriangle,
      title: "Emergency Support",
      description: "Rapid response emergency support for critical issues that require immediate attention."
    }
  ];

  const maintenanceProcess = [
    {
      step: "01",
      title: "Health Assessment",
      description: "Comprehensive evaluation of your current system health and performance metrics."
    },
    {
      step: "02",
      title: "Maintenance Planning",
      description: "Development of a customized maintenance schedule based on your business needs."
    },
    {
      step: "03",
      title: "Proactive Monitoring",
      description: "Implementation of monitoring tools and alerts for early issue detection."
    },
    {
      step: "04",
      title: "Regular Updates",
      description: "Scheduled updates, patches, and improvements to keep systems current."
    },
    {
      step: "05",
      title: "Performance Reports",
      description: "Regular reporting on system performance, uptime, and maintenance activities."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <TechBackground />
      
      {/* Header */}
      <motion.header 
        className="relative z-10 p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link 
          to="/" 
          className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Link>
      </motion.header>

      {/* Hero Section */}
      <motion.section 
        className="relative z-10 px-6 py-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <AnimatedIcon 
                icon={Settings} 
                size={80} 
                className="text-cyan-400 mx-auto" 
                delay={0.2}
              />
            </motion.div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            System Maintenance
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Keep your applications running smoothly with our comprehensive maintenance and support services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Maintenance Quote
            </motion.button>
            <motion.button
              className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Support Plans
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="relative z-10 px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Maintenance Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -5 }}
              >
                <div className="mb-6">
                  <AnimatedIcon 
                    icon={feature.icon} 
                    size={48} 
                    className="text-cyan-400" 
                    delay={index * 0.1}
                  />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Process Section */}
      <motion.section 
        className="relative z-10 px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Our Maintenance Process
          </h2>
          <div className="space-y-8">
            {maintenanceProcess.map((process, index) => (
              <motion.div
                key={index}
                className="flex flex-col md:flex-row items-center gap-8 bg-gray-800/30 backdrop-blur-sm p-8 rounded-xl border border-gray-700"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
                    {process.step}
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-semibold mb-4 text-white">{process.title}</h3>
                  <p className="text-gray-300 text-lg">{process.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section 
        className="relative z-10 px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Maintenance Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Basic Maintenance',
                price: 'R1,500',
                period: '/month',
                features: [
                  'Monthly Updates',
                  'Basic Monitoring',
                  'Email Support',
                  'Security Patches',
                  'Performance Reports'
                ]
              },
              {
                title: 'Professional Maintenance',
                price: 'R3,500',
                period: '/month',
                features: [
                  '24/7 System Monitoring',
                  'Regular Security Updates',
                  'Performance Optimization',
                  'Priority Support',
                  'Monthly Reports',
                  'Backup Management'
                ],
                popular: true
              },
              {
                title: 'Enterprise Maintenance',
                price: 'R7,500',
                period: '/month',
                features: [
                  'Dedicated Support Team',
                  'Real-time Monitoring',
                  'Emergency Response',
                  'Custom Integrations',
                  'Weekly Reports',
                  'SLA Guarantee'
                ]
              }
            ].map((plan, index) => (
              <motion.div
                key={plan.title}
                className={`bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border ${
                  plan.popular ? 'border-cyan-400 relative' : 'border-gray-700'
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-cyan-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-4">{plan.title}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-cyan-400">{plan.price}</span>
                  <span className="text-gray-300">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={feature} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700'
                      : 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/contact'}
                >
                  Choose Plan
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default MaintenancePage;