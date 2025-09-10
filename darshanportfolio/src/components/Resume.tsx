import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Download, FileText, Award, Briefcase } from 'lucide-react';

export default function Resume() {
  const handleDownloadResume = () => {
    // In a real application, this would trigger a PDF download
    alert('Resume download would start here!');
  };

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
            Resume & Qualifications
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Download my complete resume or explore my key qualifications and achievements
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Experience Highlights */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-blue-900/30 border-blue-500/20 backdrop-blur-sm h-full">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Experience</h3>
                </div>
                <div className="space-y-6">
                  <div className="border-l-2 border-blue-400/30 pl-4">
                    <h4 className="font-semibold text-blue-300">Senior Hardware Engineer</h4>
                    <p className="text-gray-400 text-sm">TechCorp • 2022 - Present</p>
                    <p className="text-gray-300 text-sm mt-2">Leading embedded systems development and IoT solution architecture</p>
                  </div>
                  <div className="border-l-2 border-blue-400/30 pl-4">
                    <h4 className="font-semibold text-blue-300">Full-Stack Developer</h4>
                    <p className="text-gray-400 text-sm">StartupXYZ • 2021 - 2022</p>
                    <p className="text-gray-300 text-sm mt-2">Built scalable web applications and mobile solutions</p>
                  </div>
                  <div className="border-l-2 border-blue-400/30 pl-4">
                    <h4 className="font-semibold text-blue-300">Engineering Intern</h4>
                    <p className="text-gray-400 text-sm">MegaInc • 2020 - 2021</p>
                    <p className="text-gray-300 text-sm mt-2">Developed prototypes for next-gen consumer electronics</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 border-purple-500/20 backdrop-blur-sm h-full">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Certifications</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold text-purple-300">AWS Certified Solutions Architect</h4>
                    <p className="text-gray-400 text-sm">Amazon Web Services • 2023</p>
                  </div>
                  <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold text-purple-300">Certified Embedded Systems Engineer</h4>
                    <p className="text-gray-400 text-sm">IEEE • 2022</p>
                  </div>
                  <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold text-purple-300">React Developer Certification</h4>
                    <p className="text-gray-400 text-sm">Meta • 2021</p>
                  </div>
                  <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold text-purple-300">Google Cloud Professional</h4>
                    <p className="text-gray-400 text-sm">Google • 2021</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Key Achievements */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/50 to-pink-900/30 border-pink-500/20 backdrop-blur-sm h-full">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Achievements</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center">
                      <span className="text-pink-300 font-bold">5</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Patents Filed</p>
                      <p className="text-gray-400 text-sm">IoT & Embedded Systems</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center">
                      <span className="text-pink-300 font-bold">50+</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Projects Completed</p>
                      <p className="text-gray-400 text-sm">Hardware & Software</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center">
                      <span className="text-pink-300 font-bold">10+</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Awards Received</p>
                      <p className="text-gray-400 text-sm">Innovation & Excellence</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center">
                      <span className="text-pink-300 font-bold">5</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Years Experience</p>
                      <p className="text-gray-400 text-sm">Professional Development</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Download Resume Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-purple-500/20 backdrop-blur-sm inline-block">
            <CardContent className="p-12">
              <div className="flex flex-col items-center space-y-6">
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                >
                  <FileText className="w-10 h-10 text-white" />
                </motion.div>
                
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Download My Resume</h3>
                  <p className="text-gray-300 mb-6 max-w-md">
                    Get the complete overview of my experience, skills, and achievements in a comprehensive PDF format.
                  </p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={handleDownloadResume}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    <Download className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                    Download Resume PDF
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}