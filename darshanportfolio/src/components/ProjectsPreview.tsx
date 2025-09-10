import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectsPreviewProps {
  onNavigateProjects: () => void;
}

export default function ProjectsPreview({ onNavigateProjects }: ProjectsPreviewProps) {
  const featuredProjects = [
    {
      id: 1,
      title: "Smart IoT Home Automation",
      description: "Complete home automation system with Arduino, sensors, and mobile app control.",
      image: "https://images.unsplash.com/photo-1702390796625-6dd9b46b1c0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb3QlMjBzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc1NzQ4NDIxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Hardware",
      technologies: ["Arduino", "IoT", "React Native", "Firebase"],
      featured: true
    },
    {
      id: 2,
      title: "Real-time Data Dashboard",
      description: "Interactive dashboard for visualizing sensor data with live updates and analytics.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc0NDE1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Software",
      technologies: ["React", "D3.js", "Node.js", "WebSocket"],
      featured: true
    },
    {
      id: 3,
      title: "Embedded Security System",
      description: "Advanced security system with facial recognition and remote monitoring capabilities.",
      image: "https://images.unsplash.com/photo-1744368191937-8fe5fde474a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTc0ODQyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Hardware",
      technologies: ["Raspberry Pi", "OpenCV", "Python", "TensorFlow"],
      featured: true
    },
    {
      id: 4,
      title: "Mobile Fitness Tracker",
      description: "Cross-platform mobile app with wearable device integration and health analytics.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbnxlbnwxfHx8fDE3NTc0MzYwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Software",
      technologies: ["React Native", "BLE", "SQLite", "Chart.js"],
      featured: true
    },
    {
      id: 5,
      title: "Arduino Weather Station",
      description: "Wireless weather monitoring system with cloud data logging and web interface.",
      image: "https://images.unsplash.com/photo-1651231960369-3c31ab2a490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwbWljcm9jb250cm9sbGVyJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzU3NDg0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Hardware",
      technologies: ["Arduino", "WiFi", "Sensors", "AWS IoT"],
      featured: true
    },
    {
      id: 6,
      title: "E-commerce Platform",
      description: "Full-stack e-commerce solution with payment integration and admin dashboard.",
      image: "https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NTc0NjU5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Software",
      technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
      featured: true
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore my latest work spanning hardware engineering and software development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-purple-500/20 backdrop-blur-sm overflow-hidden h-full">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <Badge 
                      variant="outline" 
                      className={`${
                        project.category === 'Hardware' 
                          ? 'bg-blue-500/20 border-blue-400/50 text-blue-300' 
                          : 'bg-purple-500/20 border-purple-400/50 text-purple-300'
                      }`}
                    >
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm text-white border-0 hover:bg-white/30">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </Button>
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm text-white border-0 hover:bg-white/30">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </Button>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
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
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            onClick={onNavigateProjects}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg group"
          >
            View All Projects
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}