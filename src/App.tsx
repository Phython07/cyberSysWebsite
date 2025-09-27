import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingSpinner from './components/LoadingSpinner';
import Hero from './components/Hero';
import Header from './components/Header';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactPage from './pages/ContactPage';
import BusinessAnalysisPage from './pages/BusinessAnalysisPage';
import DevelopmentPage from './pages/DevelopmentPage';
import TestingPage from './pages/TestingPage';
import ProductionPage from './pages/ProductionPage';
import MaintenancePage from './pages/MaintenancePage';
import SaaSPage from './pages/SaaSPage';

const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services/business-analysis" element={<BusinessAnalysisPage />} />
          <Route path="/services/development" element={<DevelopmentPage />} />
          <Route path="/services/testing" element={<TestingPage />} />
          <Route path="/services/production" element={<ProductionPage />} />
          <Route path="/services/maintenance" element={<MaintenancePage />} />
          <Route path="/services/saas-solutions" element={<SaaSPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;