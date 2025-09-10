// Advanced animations and effects

document.addEventListener('DOMContentLoaded', function() {
    initializeAdvancedAnimations();
});

function initializeAdvancedAnimations() {
    initializeTypingEffect();
    initializeParallaxEffect();
    initializeCountUpAnimations();
    initializeMorphingShapes();
    initializeProjectCardAnimations();
    initializeSkillAnimations();
    
    console.log('Advanced animations initialized!');
}

// Typing Effect for Hero Section
function initializeTypingEffect() {
    const typingTexts = document.querySelectorAll('.typing-effect');
    
    typingTexts.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #a78bfa';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Remove cursor after typing
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing after element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(typeWriter, 500);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    });
}

// Parallax Effect
function initializeParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', throttle(() => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    }, 10));
}

// Count Up Animations
function initializeCountUpAnimations() {
    const countElements = document.querySelectorAll('.count-up');
    
    const animateCount = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = parseInt(element.getAttribute('data-duration')) || 2000;
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCount = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target;
            }
        };
        
        updateCount();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    countElements.forEach(element => observer.observe(element));
}

// Morphing Shapes Background
function initializeMorphingShapes() {
    const shapeContainer = document.querySelector('.morphing-shapes');
    if (!shapeContainer) return;
    
    // Create SVG morphing shapes
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.zIndex = '-1';
    
    for (let i = 0; i < 3; i++) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', `url(#gradient${i})`);
        path.setAttribute('opacity', '0.1');
        
        // Define gradients
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', `gradient${i}`);
        
        const colors = [
            ['#3b82f6', '#8b5cf6'],
            ['#8b5cf6', '#ec4899'],
            ['#ec4899', '#3b82f6']
        ];
        
        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', colors[i][0]);
        
        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('stop-color', colors[i][1]);
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.appendChild(defs);
        svg.appendChild(path);
        
        // Animate morphing
        animateMorphing(path, i);
    }
    
    shapeContainer.appendChild(svg);
}

function animateMorphing(path, index) {
    const shapes = [
        'M20,20 Q40,5 60,20 T100,20 L100,80 Q80,95 60,80 T20,80 Z',
        'M10,30 Q30,10 50,30 T90,30 L90,70 Q70,90 50,70 T10,70 Z',
        'M15,25 Q35,8 55,25 T95,25 L95,75 Q75,92 55,75 T15,75 Z'
    ];
    
    let currentShape = 0;
    
    setInterval(() => {
        currentShape = (currentShape + 1) % shapes.length;
        path.style.transition = 'd 2s ease-in-out';
        path.setAttribute('d', shapes[currentShape]);
    }, 3000 + index * 1000);
    
    // Initial shape
    path.setAttribute('d', shapes[0]);
}

// Enhanced Project Card Animations
function initializeProjectCardAnimations() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        // Staggered animation on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, index * 150);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        // Set initial state
        card.style.transform = 'translateY(50px)';
        card.style.opacity = '0';
        card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        observer.observe(card);
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
            
            // Animate project image
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1) rotate(2deg)';
            }
            
            // Animate badges
            const badges = this.querySelectorAll('.badge');
            badges.forEach((badge, i) => {
                setTimeout(() => {
                    badge.style.transform = 'scale(1.1)';
                }, i * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px) scale(1)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
            
            // Reset image
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1) rotate(0deg)';
            }
            
            // Reset badges
            const badges = this.querySelectorAll('.badge');
            badges.forEach(badge => {
                badge.style.transform = 'scale(1)';
            });
        });
    });
}

// Skill Animation Enhancement
function initializeSkillAnimations() {
    const skillBadges = document.querySelectorAll('.skill-badge');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const badges = entry.target.querySelectorAll('.skill-badge');
                badges.forEach((badge, index) => {
                    setTimeout(() => {
                        badge.style.opacity = '1';
                        badge.style.transform = 'scale(1) translateY(0)';
                        
                        // Add a subtle bounce effect
                        setTimeout(() => {
                            badge.style.transform = 'scale(1.05) translateY(-2px)';
                            setTimeout(() => {
                                badge.style.transform = 'scale(1) translateY(0)';
                            }, 150);
                        }, 200);
                    }, index * 100);
                });
                observer.unobserve(entry.target);
            }
        });
    });
    
    // Find skill containers
    const skillContainers = document.querySelectorAll('.skills-container');
    skillContainers.forEach(container => {
        // Set initial state for badges
        const badges = container.querySelectorAll('.skill-badge');
        badges.forEach(badge => {
            badge.style.opacity = '0';
            badge.style.transform = 'scale(0.8) translateY(20px)';
            badge.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        });
        
        observer.observe(container);
    });
}

// Advanced Loading Animation
function createLoadingAnimation() {
    const loader = document.createElement('div');
    loader.id = 'advanced-loader';
    loader.innerHTML = `
        <div class="loader-container">
            <div class="loader-circle"></div>
            <div class="loader-circle"></div>
            <div class="loader-circle"></div>
            <div class="loader-text">Loading Portfolio...</div>
        </div>
    `;
    
    // Add loader styles
    const style = document.createElement('style');
    style.textContent = `
        #advanced-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0f172a, #581c87, #0f172a);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        }
        
        .loader-container {
            text-align: center;
        }
        
        .loader-circle {
            width: 20px;
            height: 20px;
            background: linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899);
            border-radius: 50%;
            display: inline-block;
            margin: 0 10px;
            animation: loaderBounce 1.4s ease-in-out infinite both;
        }
        
        .loader-circle:nth-child(1) { animation-delay: -0.32s; }
        .loader-circle:nth-child(2) { animation-delay: -0.16s; }
        
        .loader-text {
            color: white;
            font-size: 1.2rem;
            margin-top: 2rem;
            font-weight: 600;
        }
        
        @keyframes loaderBounce {
            0%, 80%, 100% {
                transform: scale(0);
            }
            40% {
                transform: scale(1);
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(loader);
    
    // Remove loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
                style.remove();
            }, 500);
        }, 1000);
    });
}

// Mouse Trail Effect
function initializeMouseTrail() {
    const trail = [];
    const trailLength = 10;
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'mouse-trail-dot';
        dot.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #3b82f6, #8b5cf6);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - i / trailLength};
            transition: all 0.3s ease;
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function updateTrail() {
        for (let i = trail.length - 1; i > 0; i--) {
            trail[i].style.left = trail[i - 1].style.left;
            trail[i].style.top = trail[i - 1].style.top;
        }
        
        trail[0].style.left = mouseX + 'px';
        trail[0].style.top = mouseY + 'px';
        
        requestAnimationFrame(updateTrail);
    }
    
    updateTrail();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    createLoadingAnimation();
    
    // Enable mouse trail on desktop only
    if (window.innerWidth > 768) {
        initializeMouseTrail();
    }
});

// Utility function for easing animations
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

// Custom scroll reveal with different directions
function initializeCustomScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const direction = element.getAttribute('data-reveal');
                
                element.classList.add('revealed');
                
                switch (direction) {
                    case 'left':
                        element.style.transform = 'translateX(0)';
                        break;
                    case 'right':
                        element.style.transform = 'translateX(0)';
                        break;
                    case 'up':
                        element.style.transform = 'translateY(0)';
                        break;
                    case 'scale':
                        element.style.transform = 'scale(1)';
                        break;
                    default:
                        element.style.transform = 'translateY(0)';
                }
                
                element.style.opacity = '1';
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(element => {
        const direction = element.getAttribute('data-reveal');
        
        // Set initial states
        element.style.opacity = '0';
        element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        switch (direction) {
            case 'left':
                element.style.transform = 'translateX(-50px)';
                break;
            case 'right':
                element.style.transform = 'translateX(50px)';
                break;
            case 'up':
                element.style.transform = 'translateY(50px)';
                break;
            case 'scale':
                element.style.transform = 'scale(0.8)';
                break;
            default:
                element.style.transform = 'translateY(30px)';
        }
        
        observer.observe(element);
    });
}