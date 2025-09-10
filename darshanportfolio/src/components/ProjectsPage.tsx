import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, ExternalLink, Github, Filter, Grid, List } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectsPageProps {
  onNavigateHome: () => void;
}

export default function ProjectsPage({ onNavigateHome }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | 'hardware' | 'software'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const allProjects = [
    {
      id: 1,
      title: "Smart IoT Home Automation",
      description: "Complete home automation system with Arduino, sensors, and mobile app control. Features voice control, energy monitoring, and remote access capabilities.",
      image: "https://images.unsplash.com/photo-1702390796625-6dd9b46b1c0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb3QlMjBzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc1NzQ4NDIxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "hardware",
      technologies: ["Arduino", "IoT", "React Native", "Firebase", "ESP32", "MQTT"],
      github: "https://github.com/alexjohnson/iot-home",
      demo: "https://iot-home-demo.com",
      featured: true
    },
    {
      id: 2,
      title: "Real-time Data Dashboard",
      description: "Interactive dashboard for visualizing sensor data with live updates, analytics, and customizable widgets. Built with modern web technologies.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc0NDE1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "software",
      technologies: ["React", "D3.js", "Node.js", "WebSocket", "MongoDB", "TypeScript"],
      github: "https://github.com/alexjohnson/dashboard",
      demo: "https://dashboard-demo.com",
      featured: true
    },
    {
      id: 3,
      title: "Embedded Security System",
      description: "Advanced security system with facial recognition, motion detection, and remote monitoring capabilities using edge computing.",
      image: "https://images.unsplash.com/photo-1744368191937-8fe5fde474a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTc0ODQyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "hardware",
      technologies: ["Raspberry Pi", "OpenCV", "Python", "TensorFlow", "RTSP", "Edge AI"],
      github: "https://github.com/alexjohnson/security-system",
      demo: "https://security-demo.com",
      featured: true
    },
    {
      id: 4,
      title: "Mobile Fitness Tracker",
      description: "Cross-platform mobile app with wearable device integration, health analytics, and social features for fitness enthusiasts.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbnxlbnwxfHx8fDE3NTc0MzYwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "software",
      technologies: ["React Native", "BLE", "SQLite", "Chart.js", "Firebase", "HealthKit"],
      github: "https://github.com/alexjohnson/fitness-tracker",
      demo: "https://fitness-demo.com",
      featured: true
    },
    {
      id: 5,
      title: "Arduino Weather Station",
      description: "Wireless weather monitoring system with cloud data logging, web interface, and mobile notifications for weather alerts.",
      image: "https://images.unsplash.com/photo-1651231960369-3c31ab2a490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwbWljcm9jb250cm9sbGVyJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzU3NDg0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "hardware",
      technologies: ["Arduino", "WiFi", "Sensors", "AWS IoT", "Python", "API"],
      github: "https://github.com/alexjohnson/weather-station",
      demo: "https://weather-demo.com",
      featured: true
    },
    {
      id: 6,
      title: "E-commerce Platform",
      description: "Full-stack e-commerce solution with payment integration, admin dashboard, inventory management, and analytics.",
      image: "https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NTc0NjU5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "software",
      technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind", "Prisma", "Vercel"],
      github: "https://github.com/alexjohnson/ecommerce",
      demo: "https://ecommerce-demo.com",
      featured: true
    },
    {
      id: 7,
      title: "AI-Powered Assistant",
      description: "Intelligent assistant using machine learning for natural language processing and task automation.",
      image: "https://images.unsplash.com/photo-1564707944519-7a116ef3841c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhaSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3NDg0MzI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "software",
      technologies: ["Python", "TensorFlow", "NLP", "FastAPI", "Docker", "AWS"],
      github: "https://github.com/alexjohnson/ai-assistant",
      demo: "https://ai-demo.com",
      featured: false
    },
    {
      id: 8,
      title: "Blockchain Voting System",
      description: "Secure voting platform using blockchain technology for transparency and immutability.",
      image: "https://images.unsplash.com/photo-1590285836796-f772deafabfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwY3J5cHRvY3VycmVuY3klMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NzQ0NTcwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "software",
      technologies: ["Solidity", "Web3", "React", "Ethereum", "MetaMask", "IPFS"],
      github: "https://github.com/alexjohnson/blockchain-voting",
      demo: "https://voting-demo.com",
      featured: false
    },
    {
      id: 9,
      title: "VR Training Simulator",
      description: "Virtual reality training application for industrial safety procedures and equipment operation.",
      image: "https://images.unsplash.com/photo-1660190366607-9b192135e0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMHZyJTIwaGVhZHNldHxlbnwxfHx8fDE3NTc0ODQzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "software",
      technologies: ["Unity", "C#", "VR SDK", "3D Modeling", "Oculus", "SteamVR"],
      github: "https://github.com/alexjohnson/vr-training",
      demo: "https://vr-demo.com",
      featured: false
    }
  ];

  const filteredProjects = filter === 'all' 
    ? allProjects 
    : allProjects.filter(project => project.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-24 pb-12 px-6"
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <Button
            onClick={onNavigateHome}
            variant="outline"
            className="mb-6 border-purple-400 text-purple-300 hover:bg-purple-400/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            All Projects
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Explore my complete portfolio of hardware and software projects, showcasing innovation and technical expertise.
          </p>
        </motion.div>

        {/* Filters and View Controls */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All Projects', count: allProjects.length },
              { key: 'hardware', label: 'Hardware', count: allProjects.filter(p => p.category === 'hardware').length },
              { key: 'software', label: 'Software', count: allProjects.filter(p => p.category === 'software').length }
            ].map((filterOption) => (
              <Button
                key={filterOption.key}
                onClick={() => setFilter(filterOption.key as any)}
                variant={filter === filterOption.key ? "default" : "outline"}
                className={`${
                  filter === filterOption.key
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'border-purple-400/30 text-purple-300 hover:bg-purple-400/10'
                }`}
              >
                <Filter className="w-4 h-4 mr-2" />
                {filterOption.label} ({filterOption.count})
              </Button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => setViewMode('grid')}
              variant={viewMode === 'grid' ? "default" : "outline"}
              size="sm"
              className={viewMode === 'grid' ? 'bg-purple-600' : 'border-purple-400/30 text-purple-300'}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => setViewMode('list')}
              variant={viewMode === 'list' ? "default" : "outline"}
              size="sm"
              className={viewMode === 'list' ? 'bg-purple-600' : 'border-purple-400/30 text-purple-300'}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Projects Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={
              viewMode === 'grid' 
                ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" 
                : "space-y-6"
            }
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className={`bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-purple-500/20 backdrop-blur-sm overflow-hidden h-full ${
                  viewMode === 'list' ? 'flex flex-col lg:flex-row' : ''
                }`}>
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'lg:w-1/3' : ''}`}>
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className={`object-cover transition-transform duration-300 group-hover:scale-110 ${
                        viewMode === 'list' ? 'w-full h-48 lg:h-full' : 'w-full h-48'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4">
                      <Badge 
                        variant="outline" 
                        className={`${
                          project.category === 'hardware' 
                            ? 'bg-blue-500/20 border-blue-400/50 text-blue-300' 
                            : 'bg-purple-500/20 border-purple-400/50 text-purple-300'
                        }`}
                      >
                        {project.category}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="bg-white/20 backdrop-blur-sm text-white border-0 hover:bg-white/30"
                          onClick={() => window.open(project.github, '_blank')}
                        >
                          <Github className="w-4 h-4 mr-1" />
                          Code
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-white/20 backdrop-blur-sm text-white border-0 hover:bg-white/30"
                          onClick={() => window.open(project.demo, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Demo
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className={`p-6 ${viewMode === 'list' ? 'lg:w-2/3' : ''}`}>
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech}
                          variant="outline" 
                          className="text-xs bg-gray-800/50 border-gray-600/50 text-gray-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {project.featured && (
                      <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white">
                        Featured
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-gray-400">No projects found for the selected filter.</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}