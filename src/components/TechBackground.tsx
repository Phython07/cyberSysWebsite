import React from 'react';

const TechBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Matrix-style digital rain effect */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute text-cyan-400 text-xs font-mono animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          >
            {Math.random() > 0.5 ? '1' : '0'}
          </div>
        ))}
      </div>

      {/* Animated Circuit Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Horizontal Lines */}
        <line x1="0" y1="200" x2="1920" y2="200" stroke="url(#circuitGradient)" strokeWidth="2" filter="url(#glow)" className="animate-pulse" />
        <line x1="0" y1="400" x2="1920" y2="400" stroke="url(#circuitGradient)" strokeWidth="1" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '1s' }} />
        <line x1="0" y1="600" x2="1920" y2="600" stroke="url(#circuitGradient)" strokeWidth="2" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '2s' }} />
        <line x1="0" y1="800" x2="1920" y2="800" stroke="url(#circuitGradient)" strokeWidth="1" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
        
        {/* Vertical Lines */}
        <line x1="300" y1="0" x2="300" y2="1080" stroke="url(#circuitGradient)" strokeWidth="1" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
        <line x1="600" y1="0" x2="600" y2="1080" stroke="url(#circuitGradient)" strokeWidth="2" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
        <line x1="900" y1="0" x2="900" y2="1080" stroke="url(#circuitGradient)" strokeWidth="1" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '2.2s' }} />
        <line x1="1200" y1="0" x2="1200" y2="1080" stroke="url(#circuitGradient)" strokeWidth="2" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '1.8s' }} />
        <line x1="1500" y1="0" x2="1500" y2="1080" stroke="url(#circuitGradient)" strokeWidth="1" filter="url(#glow)" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
        
        {/* Tech Patterns */}
        <rect x="100" y="100" width="50" height="50" fill="none" stroke="url(#circuitGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '2.5s' }} />
        <rect x="1700" y="300" width="80" height="80" fill="none" stroke="url(#circuitGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '1.2s' }} />
        <circle cx="200" cy="900" r="30" fill="none" stroke="url(#circuitGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '3s' }} />
        <circle cx="1600" cy="700" r="40" fill="none" stroke="url(#circuitGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
        
        {/* Circuit Nodes */}
        <circle cx="300" cy="200" r="4" fill="#06b6d4" filter="url(#glow)" className="animate-ping" />
        <circle cx="600" cy="400" r="6" fill="#3b82f6" filter="url(#glow)" className="animate-ping" style={{ animationDelay: '1s' }} />
        <circle cx="900" cy="600" r="4" fill="#8b5cf6" filter="url(#glow)" className="animate-ping" style={{ animationDelay: '2s' }} />
        <circle cx="1200" cy="800" r="5" fill="#06b6d4" filter="url(#glow)" className="animate-ping" style={{ animationDelay: '0.5s' }} />
        <circle cx="1500" cy="200" r="4" fill="#3b82f6" filter="url(#glow)" className="animate-ping" style={{ animationDelay: '1.5s' }} />
        <circle cx="150" cy="500" r="3" fill="#8b5cf6" filter="url(#glow)" className="animate-ping" style={{ animationDelay: '2.8s' }} />
        <circle cx="1750" cy="600" r="5" fill="#06b6d4" filter="url(#glow)" className="animate-ping" style={{ animationDelay: '1.3s' }} />
      </svg>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float ${
              i % 3 === 0 ? 'w-1 h-1 bg-cyan-400' : 
              i % 3 === 1 ? 'w-2 h-2 bg-blue-400' : 
              'w-1.5 h-1.5 bg-purple-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              filter: 'blur(0.5px)'
            }}
          />
        ))}
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
      
      {/* Animated Data Streams */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"
            style={{
              width: '200px',
              left: `${Math.random() * 80}%`,
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: '3s'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default TechBackground;