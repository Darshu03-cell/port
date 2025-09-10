import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';

type PageType = 'home' | 'projects' | 'login';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  isScrolled: boolean;
}

export default function Header({ currentPage, onNavigate, isScrolled }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-900/80 backdrop-blur-md border-b border-purple-500/20' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          Portfolio
        </motion.div>

        <div className="hidden md:flex space-x-8">
          {['Home', 'Projects', 'About', 'Contact'].map((item) => (
            <motion.a
              key={item}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer relative group"
              onClick={() => {
                if (item === 'Projects') {
                  onNavigate('projects');
                } else if (item === 'Home') {
                  onNavigate('home');
                } else {
                  const element = document.getElementById(item.toLowerCase());
                  element?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {item}
              <motion.div
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        <Button
          onClick={() => onNavigate('login')}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 text-white"
        >
          Login
        </Button>
      </nav>
    </motion.header>
  );
}