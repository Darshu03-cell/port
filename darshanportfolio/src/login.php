<?php
session_start();
$page = 'login';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'];
    
    if ($action === 'login') {
        // Handle login
        $email = $_POST['email'];
        $password = $_POST['password'];
        
        // In a real application, you would validate against a database
        $_SESSION['user_logged_in'] = true;
        $_SESSION['user_email'] = $email;
        header('Location: index.php');
        exit;
    } elseif ($action === 'signup') {
        // Handle signup
        $name = $_POST['name'];
        $email = $_POST['email'];
        $password = $_POST['password'];
        $confirm_password = $_POST['confirm_password'];
        
        // In a real application, you would save to database
        $_SESSION['user_logged_in'] = true;
        $_SESSION['user_email'] = $email;
        $_SESSION['user_name'] = $name;
        header('Location: index.php');
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Alex Johnson Portfolio</title>
    <link href="assets/css/styles.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="dark bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen text-white relative overflow-x-hidden">
    <!-- Animated Background -->
    <div class="fixed inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent_50%)]"></div>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.3),transparent_50%)]"></div>
    </div>

    <!-- Floating particles -->
    <div class="fixed inset-0 z-10 pointer-events-none" id="particles"></div>

    <div class="relative z-20">
        <?php include 'includes/header.php'; ?>
        
        <main class="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center opacity-0 animate-fade-in">
            <div class="container mx-auto max-w-6xl">
                <!-- Header -->
                <div class="mb-8 animate-slide-up">
                    <a href="index.php" class="inline-flex items-center mb-6 px-4 py-2 border border-purple-400 text-purple-300 hover:bg-purple-400/10 rounded-lg transition-colors">
                        <i class="fas fa-arrow-left mr-2"></i>
                        Back to Home
                    </a>
                </div>

                <!-- Main Container -->
                <div class="auth-container animate-scale-up" style="animation-delay: 0.2s;">
                    <div class="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/20 backdrop-blur-sm rounded-lg overflow-hidden">
                        <div class="grid lg:grid-cols-2">
                            <!-- Left Side - Decorative -->
                            <div class="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-blue-900/30 to-purple-900/30 relative overflow-hidden animate-slide-left" style="animation-delay: 0.4s;">
                                <!-- Animated background elements -->
                                <div class="absolute inset-0" id="auth-particles"></div>

                                <div class="relative z-10 text-center">
                                    <div class="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center animate-spin-slow">
                                        <i class="fas fa-shield-alt text-white text-5xl"></i>
                                    </div>
                                    
                                    <h2 class="text-3xl font-bold text-white mb-4" id="auth-title">
                                        Welcome Back!
                                    </h2>
                                    <p class="text-gray-300 text-lg" id="auth-subtitle">
                                        Sign in to access your portfolio dashboard and manage your projects.
                                    </p>
                                </div>
                            </div>

                            <!-- Right Side - Form -->
                            <div class="p-8 lg:p-12 animate-slide-right" style="animation-delay: 0.3s;">
                                <!-- Toggle Buttons -->
                                <div class="flex bg-slate-700/50 rounded-lg p-1 mb-8">
                                    <button class="auth-toggle flex-1 py-2 px-4 rounded transition-all active" data-mode="login">
                                        Sign In
                                    </button>
                                    <button class="auth-toggle flex-1 py-2 px-4 rounded transition-all" data-mode="signup">
                                        Sign Up
                                    </button>
                                </div>

                                <!-- Login Form -->
                                <div id="login-form" class="auth-form active">
                                    <h3 class="text-2xl font-bold text-white mb-6">
                                        Sign In to Your Account
                                    </h3>

                                    <form method="POST" class="space-y-6">
                                        <input type="hidden" name="action" value="login">
                                        
                                        <!-- Email field -->
                                        <div class="form-group">
                                            <i class="fas fa-envelope form-icon"></i>
                                            <input type="email" name="email" placeholder="Email Address" required 
                                                   class="form-input pl-12">
                                        </div>

                                        <!-- Password field -->
                                        <div class="form-group">
                                            <i class="fas fa-lock form-icon"></i>
                                            <input type="password" name="password" placeholder="Password" required 
                                                   class="form-input pl-12 pr-12" id="login-password">
                                            <button type="button" class="password-toggle" data-target="login-password">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </div>

                                        <!-- Submit Button -->
                                        <button type="submit" class="btn-primary w-full">
                                            Sign In
                                        </button>
                                    </form>

                                    <!-- Additional Options -->
                                    <div class="mt-6 text-center">
                                        <p class="text-gray-400">
                                            Don't have an account? 
                                            <button class="text-purple-400 hover:text-purple-300 font-semibold transition-colors auth-switch" data-target="signup">
                                                Sign up here
                                            </button>
                                        </p>
                                        
                                        <button class="text-purple-400 hover:text-purple-300 text-sm mt-2 transition-colors">
                                            Forgot your password?
                                        </button>
                                    </div>
                                </div>

                                <!-- Signup Form -->
                                <div id="signup-form" class="auth-form">
                                    <h3 class="text-2xl font-bold text-white mb-6">
                                        Create New Account
                                    </h3>

                                    <form method="POST" class="space-y-6">
                                        <input type="hidden" name="action" value="signup">
                                        
                                        <!-- Name field -->
                                        <div class="form-group">
                                            <i class="fas fa-user form-icon"></i>
                                            <input type="text" name="name" placeholder="Full Name" required 
                                                   class="form-input pl-12">
                                        </div>

                                        <!-- Email field -->
                                        <div class="form-group">
                                            <i class="fas fa-envelope form-icon"></i>
                                            <input type="email" name="email" placeholder="Email Address" required 
                                                   class="form-input pl-12">
                                        </div>

                                        <!-- Password field -->
                                        <div class="form-group">
                                            <i class="fas fa-lock form-icon"></i>
                                            <input type="password" name="password" placeholder="Password" required 
                                                   class="form-input pl-12 pr-12" id="signup-password">
                                            <button type="button" class="password-toggle" data-target="signup-password">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </div>

                                        <!-- Password strength indicator -->
                                        <div id="password-strength" class="space-y-3" style="display: none;">
                                            <div class="flex items-center justify-between">
                                                <span class="text-sm text-gray-400">Password Strength</span>
                                                <span class="text-sm font-semibold" id="strength-text">Weak</span>
                                            </div>
                                            <div class="progress-bar">
                                                <div class="progress-fill" id="strength-bar"></div>
                                            </div>
                                            
                                            <div id="password-requirements" class="grid grid-cols-1 gap-2">
                                                <div class="requirement" data-requirement="length">
                                                    <i class="fas fa-times text-red-400"></i>
                                                    <span class="text-sm">At least 8 characters</span>
                                                </div>
                                                <div class="requirement" data-requirement="uppercase">
                                                    <i class="fas fa-times text-red-400"></i>
                                                    <span class="text-sm">One uppercase letter</span>
                                                </div>
                                                <div class="requirement" data-requirement="lowercase">
                                                    <i class="fas fa-times text-red-400"></i>
                                                    <span class="text-sm">One lowercase letter</span>
                                                </div>
                                                <div class="requirement" data-requirement="number">
                                                    <i class="fas fa-times text-red-400"></i>
                                                    <span class="text-sm">One number</span>
                                                </div>
                                                <div class="requirement" data-requirement="special">
                                                    <i class="fas fa-times text-red-400"></i>
                                                    <span class="text-sm">One special character</span>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Confirm Password field -->
                                        <div class="form-group">
                                            <i class="fas fa-lock form-icon"></i>
                                            <input type="password" name="confirm_password" placeholder="Confirm Password" required 
                                                   class="form-input pl-12 pr-12" id="confirm-password">
                                            <button type="button" class="password-toggle" data-target="confirm-password">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </div>

                                        <!-- Submit Button -->
                                        <button type="submit" class="btn-primary w-full">
                                            Create Account
                                        </button>
                                    </form>

                                    <!-- Additional Options -->
                                    <div class="mt-6 text-center">
                                        <p class="text-gray-400">
                                            Already have an account? 
                                            <button class="text-purple-400 hover:text-purple-300 font-semibold transition-colors auth-switch" data-target="login">
                                                Sign in here
                                            </button>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <script src="assets/js/animations.js"></script>
    <script src="assets/js/auth.js"></script>
    <script src="assets/js/main.js"></script>
</body>
</html>