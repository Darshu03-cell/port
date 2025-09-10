import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { ArrowLeft, Eye, EyeOff, User, Mail, Lock, Shield, Check, X } from 'lucide-react';

interface LoginSignupProps {
  onNavigateHome: () => void;
}

export default function LoginSignup({ onNavigateHome }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      alert('Login successful! Welcome back.');
    } else {
      alert('Account created successfully! Welcome to the platform.');
    }
    onNavigateHome();
  };

  // Password strength calculation
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 12.5;
    if (/[^A-Za-z0-9]/.test(password)) strength += 12.5;
    return Math.min(strength, 100);
  };

  const passwordStrength = calculatePasswordStrength(formData.password);
  const getStrengthColor = (strength: number) => {
    if (strength < 25) return 'bg-red-500';
    if (strength < 50) return 'bg-orange-500';
    if (strength < 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = (strength: number) => {
    if (strength < 25) return 'Weak';
    if (strength < 50) return 'Fair';
    if (strength < 75) return 'Good';
    return 'Strong';
  };

  const passwordRequirements = [
    { text: 'At least 8 characters', met: formData.password.length >= 8 },
    { text: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { text: 'One lowercase letter', met: /[a-z]/.test(formData.password) },
    { text: 'One number', met: /[0-9]/.test(formData.password) },
    { text: 'One special character', met: /[^A-Za-z0-9]/.test(formData.password) }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <Button
            onClick={onNavigateHome}
            variant="outline"
            className="mb-6 border-purple-400 text-purple-300 hover:bg-purple-400/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </motion.div>

        {/* Main Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-purple-500/20 backdrop-blur-sm overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left Side - Decorative */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-blue-900/30 to-purple-900/30 relative overflow-hidden"
              >
                {/* Animated background elements */}
                <div className="absolute inset-0">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 1, 0.3],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center"
                  >
                    <Shield className="w-16 h-16 text-white" />
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4">
                    {isLogin ? 'Welcome Back!' : 'Join Our Community'}
                  </h2>
                  <p className="text-gray-300 text-lg">
                    {isLogin 
                      ? 'Sign in to access your portfolio dashboard and manage your projects.'
                      : 'Create an account to showcase your projects and connect with other developers.'
                    }
                  </p>
                </div>
              </motion.div>

              {/* Right Side - Form */}
              <div className="p-8 lg:p-12">
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {/* Toggle Buttons */}
                  <div className="flex bg-slate-700/50 rounded-lg p-1 mb-8">
                    <Button
                      onClick={() => setIsLogin(true)}
                      className={`flex-1 ${isLogin ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-transparent text-gray-400 hover:text-white'}`}
                    >
                      Sign In
                    </Button>
                    <Button
                      onClick={() => setIsLogin(false)}
                      className={`flex-1 ${!isLogin ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-transparent text-gray-400 hover:text-white'}`}
                    >
                      Sign Up
                    </Button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isLogin ? 'login' : 'signup'}
                      initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-2xl font-bold text-white mb-6">
                        {isLogin ? 'Sign In to Your Account' : 'Create New Account'}
                      </h3>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name field (signup only) */}
                        {!isLogin && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="relative"
                          >
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                            <Input
                              name="name"
                              placeholder="Full Name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required={!isLogin}
                              className="pl-12 bg-slate-700/50 border-purple-500/30 focus:border-purple-400 text-white placeholder-gray-400 h-12"
                            />
                          </motion.div>
                        )}

                        {/* Email field */}
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                          <Input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="pl-12 bg-slate-700/50 border-purple-500/30 focus:border-purple-400 text-white placeholder-gray-400 h-12"
                          />
                        </div>

                        {/* Password field */}
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                          <Input
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                            className="pl-12 pr-12 bg-slate-700/50 border-purple-500/30 focus:border-purple-400 text-white placeholder-gray-400 h-12"
                          />
                          <Button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-transparent hover:bg-transparent text-purple-400 hover:text-purple-300 p-0"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </Button>
                        </div>

                        {/* Password strength indicator (signup only) */}
                        {!isLogin && formData.password && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-400">Password Strength</span>
                              <span className={`text-sm font-semibold ${
                                passwordStrength < 50 ? 'text-red-400' : 
                                passwordStrength < 75 ? 'text-yellow-400' : 'text-green-400'
                              }`}>
                                {getStrengthText(passwordStrength)}
                              </span>
                            </div>
                            <Progress 
                              value={passwordStrength} 
                              className="h-2"
                            />
                            
                            <div className="grid grid-cols-1 gap-2">
                              {passwordRequirements.map((req, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                  className="flex items-center space-x-2"
                                >
                                  {req.met ? (
                                    <Check className="w-4 h-4 text-green-400" />
                                  ) : (
                                    <X className="w-4 h-4 text-red-400" />
                                  )}
                                  <span className={`text-sm ${req.met ? 'text-green-400' : 'text-gray-400'}`}>
                                    {req.text}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {/* Confirm Password field (signup only) */}
                        {!isLogin && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="relative"
                          >
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                            <Input
                              name="confirmPassword"
                              type={showConfirmPassword ? 'text' : 'password'}
                              placeholder="Confirm Password"
                              value={formData.confirmPassword}
                              onChange={handleInputChange}
                              required={!isLogin}
                              className="pl-12 pr-12 bg-slate-700/50 border-purple-500/30 focus:border-purple-400 text-white placeholder-gray-400 h-12"
                            />
                            <Button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-transparent hover:bg-transparent text-purple-400 hover:text-purple-300 p-0"
                            >
                              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </Button>
                          </motion.div>
                        )}

                        {/* Submit Button */}
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-12 text-lg font-semibold relative overflow-hidden group"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                            {isLogin ? 'Sign In' : 'Create Account'}
                          </Button>
                        </motion.div>
                      </form>

                      {/* Additional Options */}
                      <div className="mt-6 text-center">
                        <p className="text-gray-400">
                          {isLogin ? "Don't have an account? " : "Already have an account? "}
                          <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                          >
                            {isLogin ? 'Sign up here' : 'Sign in here'}
                          </button>
                        </p>
                        
                        {isLogin && (
                          <button className="text-purple-400 hover:text-purple-300 text-sm mt-2 transition-colors">
                            Forgot your password?
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}