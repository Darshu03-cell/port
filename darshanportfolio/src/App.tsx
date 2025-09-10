import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsPreview from './components/ProjectsPreview';
import Resume from './components/Resume';
import Contact from './components/Contact';
import ProjectsPage from './components/ProjectsPage';
import LoginSignup from './components/LoginSignup';
import { Button } from './components/ui/button';

type PageType = 'home' | 'projects' | 'login';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'projects':
        return <ProjectsPage onNavigateHome={() => setCurrentPage('home')} />;
      case 'login':
        return <LoginSignup onNavigateHome={() => setCurrentPage('home')} />;
      default:
        return (
          <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen"
          >
            <Hero onNavigateProjects={() => setCurrentPage('projects')} />
            <About />
            <ProjectsPreview onNavigateProjects={() => setCurrentPage('projects')} />
            <Resume />
            <Contact />
          </motion.main>
        );
    }
  };

  return (
    <div className="dark bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen text-white relative overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.3),transparent_50%)]"></div>
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-20">
        <Header 
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isScrolled={isScrolled}
        />
        {renderPage()}
      </div>
    </div>
  );
}