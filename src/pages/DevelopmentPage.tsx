import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code, Smartphone, Globe, Database, Cloud, Zap } from 'lucide-react';
import AnimatedIcon from '../components/AnimatedIcon';
import TechBackground from '../components/TechBackground';

const DevelopmentPage: React.FC = () => {
  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Java', category: 'Backend' },
    { name: 'Spring Boot', category: 'Framework' },
    { name: 'Python', category: 'Backend' },
    { name: 'Django', category: 'Framework' },
    { name: 'PHP', category: 'Backend' },
    { name: 'Laravel', category: 'Framework' },
    { name: 'C#', category: 'Backend' },
    { name: '.NET Core', category: 'Framework' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'JavaScript', category: 'Language' },
    { name: 'Kotlin', category: 'Mobile' },
    { name: 'Swift', category: 'Mobile' },
    { name: 'React Native', category: 'Mobile' },
    { name: 'Flutter', category: 'Mobile' },
    { name: 'Android', category: 'Mobile' },
    { name: 'iOS', category: 'Mobile' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'Redis', category: 'Database' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'Google Cloud', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'Jenkins', category: 'DevOps' }
  ];

  const services = [
    {
      icon: Globe,
      title: 'Web Applications',
      description: 'Modern, responsive web applications built with cutting-edge technologies',
      features: ['React/Vue/Angular', 'Progressive Web Apps', 'E-commerce Solutions', 'CMS Development']
    },
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile apps for iOS and Android',
      features: ['Android (Java/Kotlin)', 'iOS (Swift)', 'React Native', 'Flutter']
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust server-side solutions and API development',
      features: ['Java Spring Boot', 'Node.js APIs', 'Python Django', 'Microservices']
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud-based applications and infrastructure',
      features: ['AWS/Azure/GCP', 'Serverless', 'Container Orchestration', 'CI/CD Pipelines']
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
                icon={Code} 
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
              Software <span className="text-cyan-400">Development</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Custom software solutions built with modern technologies and best practices
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* Services Grid */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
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
                
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      className="bg-cyan-500/20 text-cyan-300 px-3 py-2 rounded-lg text-sm text-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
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
              Technologies We <span className="text-cyan-400">Master</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-lg p-3 text-center hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-white font-bold text-sm md:text-base">{tech.name}</h3>
                <p className="text-cyan-300 text-sm">{tech.category}</p>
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
              Development <span className="text-cyan-400">Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Planning & Design', description: 'Architecture planning and UI/UX design' },
              { icon: Code, title: 'Development', description: 'Agile development with regular updates' },
              { icon: Cloud, title: 'Deployment', description: 'Testing, optimization, and deployment' }
            ].map((step, index) => (
              <motion.div
                key={step.title}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  <step.icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Development <span className="text-cyan-400">Pricing</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Web Applications',
                price: 'R5,000 - R25,000',
                features: ['Responsive Design', 'Database Integration', 'Admin Panel', 'SEO Optimization']
              },
              {
                title: 'Mobile Apps (Android)',
                price: 'R8,000 - R35,000',
                features: ['Native Android', 'Play Store Deployment', 'Push Notifications', 'Offline Support']
              },
              {
                title: 'Mobile Apps (iOS)',
                price: 'R10,000 - R40,000',
                features: ['Native iOS', 'App Store Deployment', 'iCloud Integration', 'Apple Pay Support']
              },
              {
                title: 'Cross-Platform Apps',
                price: 'R12,000 - R45,000',
                features: ['React Native/Flutter', 'iOS & Android', 'Shared Codebase', 'Faster Development']
              },
              {
                title: 'E-commerce Solutions',
                price: 'R15,000 - R60,000',
                features: ['Payment Integration', 'Inventory Management', 'Order Tracking', 'Analytics Dashboard']
              },
              {
                title: 'Enterprise Systems',
                price: 'R25,000 - R150,000',
                features: ['Custom Architecture', 'Scalable Infrastructure', 'Security Features', 'Integration APIs']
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
              Ready to Build Your <span className="text-cyan-400">Solution?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your project requirements and create something amazing together
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Your Project
                </motion.button>
              </Link>
              <motion.button 
                className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://github.com', '_blank')}
              >
                View Portfolio
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DevelopmentPage;