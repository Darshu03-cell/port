// Authentication JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeAuthPage();
});

function initializeAuthPage() {
    initializeAuthToggle();
    initializePasswordVisibility();
    initializePasswordStrength();
    initializeAuthParticles();
    
    console.log('Auth page loaded successfully!');
}

// Auth Form Toggle
function initializeAuthToggle() {
    const authToggles = document.querySelectorAll('.auth-toggle');
    const authForms = document.querySelectorAll('.auth-form');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');
    const authSwitches = document.querySelectorAll('.auth-switch');
    
    // Handle toggle buttons
    authToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const mode = this.getAttribute('data-mode');
            switchAuthMode(mode);
        });
    });
    
    // Handle switch links
    authSwitches.forEach(switchBtn => {
        switchBtn.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            switchAuthMode(target);
        });
    });
    
    function switchAuthMode(mode) {
        // Update toggle buttons
        authToggles.forEach(toggle => {
            if (toggle.getAttribute('data-mode') === mode) {
                toggle.classList.add('active');
            } else {
                toggle.classList.remove('active');
            }
        });
        
        // Update forms
        authForms.forEach(form => {
            if (form.id === `${mode}-form`) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
        
        // Update side panel content
        if (authTitle && authSubtitle) {
            if (mode === 'login') {
                authTitle.textContent = 'Welcome Back!';
                authSubtitle.textContent = 'Sign in to access your portfolio dashboard and manage your projects.';
            } else {
                authTitle.textContent = 'Join Our Community';
                authSubtitle.textContent = 'Create an account to showcase your projects and connect with other developers.';
            }
        }
        
        // Add transition effect
        const activeForm = document.querySelector('.auth-form.active');
        if (activeForm) {
            activeForm.style.opacity = '0';
            activeForm.style.transform = 'translateX(20px)';
            
            setTimeout(() => {
                activeForm.style.opacity = '1';
                activeForm.style.transform = 'translateX(0)';
            }, 100);
        }
    }
}

// Password Visibility Toggle
function initializePasswordVisibility() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetInput = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (targetInput.type === 'password') {
                targetInput.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                targetInput.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });
}

// Password Strength Indicator
function initializePasswordStrength() {
    const signupPassword = document.getElementById('signup-password');
    const strengthContainer = document.getElementById('password-strength');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');
    const requirements = document.querySelectorAll('.requirement');
    
    if (!signupPassword || !strengthContainer) return;
    
    signupPassword.addEventListener('input', function() {
        const password = this.value;
        
        if (password.length > 0) {
            strengthContainer.style.display = 'block';
            updatePasswordStrength(password);
        } else {
            strengthContainer.style.display = 'none';
        }
    });
    
    function updatePasswordStrength(password) {
        const strength = calculatePasswordStrength(password);
        const percentage = Math.min(strength, 100);
        
        // Update progress bar
        strengthBar.style.width = percentage + '%';
        
        // Update colors and text
        if (percentage < 25) {
            strengthBar.style.background = 'rgb(239 68 68)'; // red
            strengthText.textContent = 'Weak';
            strengthText.className = 'text-sm font-semibold text-red-400';
        } else if (percentage < 50) {
            strengthBar.style.background = 'rgb(245 158 11)'; // orange
            strengthText.textContent = 'Fair';
            strengthText.className = 'text-sm font-semibold text-orange-400';
        } else if (percentage < 75) {
            strengthBar.style.background = 'rgb(250 204 21)'; // yellow
            strengthText.textContent = 'Good';
            strengthText.className = 'text-sm font-semibold text-yellow-400';
        } else {
            strengthBar.style.background = 'rgb(34 197 94)'; // green
            strengthText.textContent = 'Strong';
            strengthText.className = 'text-sm font-semibold text-green-400';
        }
        
        // Update requirements
        updateRequirements(password);
    }
    
    function calculatePasswordStrength(password) {
        let strength = 0;
        
        // Length check
        if (password.length >= 8) strength += 25;
        
        // Uppercase check
        if (/[A-Z]/.test(password)) strength += 25;
        
        // Lowercase check
        if (/[a-z]/.test(password)) strength += 25;
        
        // Number check
        if (/[0-9]/.test(password)) strength += 12.5;
        
        // Special character check
        if (/[^A-Za-z0-9]/.test(password)) strength += 12.5;
        
        return strength;
    }
    
    function updateRequirements(password) {
        const checks = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[^A-Za-z0-9]/.test(password)
        };
        
        requirements.forEach(req => {
            const type = req.getAttribute('data-requirement');
            const icon = req.querySelector('i');
            const span = req.querySelector('span');
            
            if (checks[type]) {
                req.classList.add('met');
                icon.className = 'fas fa-check text-green-400';
                span.className = 'text-sm text-green-400';
            } else {
                req.classList.remove('met');
                icon.className = 'fas fa-times text-red-400';
                span.className = 'text-sm text-gray-400';
            }
        });
    }
}

// Auth Page Particles
function initializeAuthParticles() {
    const authParticlesContainer = document.getElementById('auth-particles');
    if (!authParticlesContainer) return;
    
    // Create animated particles for auth page
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (2 + Math.random() * 2) + 's';
        
        // Animate particles
        particle.style.animation = 'authFloat 4s ease-in-out infinite';
        
        authParticlesContainer.appendChild(particle);
    }
    
    // Add CSS for auth particle animation
    if (!document.querySelector('#auth-particle-styles')) {
        const style = document.createElement('style');
        style.id = 'auth-particle-styles';
        style.textContent = `
            @keyframes authFloat {
                0%, 100% {
                    transform: scale(1) translateY(0px);
                    opacity: 0.3;
                }
                25% {
                    transform: scale(1.5) translateY(-10px);
                    opacity: 1;
                }
                50% {
                    transform: scale(1) translateY(-5px);
                    opacity: 0.5;
                }
                75% {
                    transform: scale(1.2) translateY(-15px);
                    opacity: 0.8;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Form Validation
function validateForm(formData, isSignup = false) {
    const errors = [];
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Password validation
    if (formData.password.length < 8) {
        errors.push('Password must be at least 8 characters long');
    }
    
    // Signup specific validation
    if (isSignup) {
        if (!formData.name || formData.name.trim().length < 2) {
            errors.push('Please enter your full name');
        }
        
        if (formData.password !== formData.confirm_password) {
            errors.push('Passwords do not match');
        }
        
        // Strong password requirements for signup
        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
        if (!strongPasswordRegex.test(formData.password)) {
            errors.push('Password must contain uppercase, lowercase, number, and special character');
        }
    }
    
    return errors;
}

// Enhanced form submission with validation
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('#login-form form');
    const signupForm = document.querySelector('#signup-form form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            const errors = validateForm(data, false);
            
            if (errors.length > 0) {
                e.preventDefault();
                showValidationErrors(errors);
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Signing In...';
            submitBtn.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            const errors = validateForm(data, true);
            
            if (errors.length > 0) {
                e.preventDefault();
                showValidationErrors(errors);
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Creating Account...';
            submitBtn.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
});

function showValidationErrors(errors) {
    errors.forEach(error => {
        showNotification(error, 'error');
    });
}

// Add enhanced input focus effects
document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 0 3px rgba(167, 139, 250, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
});