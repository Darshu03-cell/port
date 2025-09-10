import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Cpu, Code, Zap, Globe } from 'lucide-react';

export default function About() {
  const hardwareSkills = [
    'Embedded Systems', 'Arduino', 'Raspberry Pi', 'IoT Development',
    'Circuit Design', 'PCB Design', 'Microcontrollers', 'FPGA'
  ];

  const softwareSkills = [
    'React', 'Node.js', 'Python', 'C/C++', 'JavaScript', 'TypeScript',
    'UI/UX Design', 'Web Development', 'Mobile Development', 'AI/ML'
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate engineer with expertise spanning both hardware and software domains. 
            With a strong foundation in embedded systems and modern web technologies, I bridge the gap 
            between physical and digital worlds to create innovative solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Education */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 border-purple-500/20 backdrop-blur-sm h-full">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-4">
                    <Cpu className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Education</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-purple-300">M.S. Electrical Engineering</h4>
                    <p className="text-gray-400">Stanford University • 2020-2022</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-300">B.S. Computer Engineering</h4>
                    <p className="text-gray-400">UC Berkeley • 2016-2020</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 border-purple-500/20 backdrop-blur-sm h-full">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Experience</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-purple-300">Senior Hardware Engineer</h4>
                    <p className="text-gray-400">TechCorp • 2022-Present</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-300">Full-Stack Developer</h4>
                    <p className="text-gray-400">StartupXYZ • 2021-2022</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 border-purple-500/20 backdrop-blur-sm h-full">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center mr-4">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Achievements</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-purple-300">50+ Projects Completed</h4>
                    <p className="text-gray-400">Hardware & Software</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-300">5 Patents Filed</h4>
                    <p className="text-gray-400">IoT & Embedded Systems</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Skills Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Hardware Skills */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-blue-900/30 border-blue-500/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Cpu className="w-8 h-8 text-blue-400 mr-3" />
                  <h3 className="text-2xl font-semibold text-white">Hardware Skills</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {hardwareSkills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Badge 
                        variant="outline" 
                        className="bg-blue-500/10 border-blue-400/30 text-blue-300 hover:bg-blue-500/20 transition-colors"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Software Skills */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 border-purple-500/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Code className="w-8 h-8 text-purple-400 mr-3" />
                  <h3 className="text-2xl font-semibold text-white">Software Skills</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {softwareSkills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Badge 
                        variant="outline" 
                        className="bg-purple-500/10 border-purple-400/30 text-purple-300 hover:bg-purple-500/20 transition-colors"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}