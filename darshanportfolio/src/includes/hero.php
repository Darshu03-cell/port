<section class="min-h-screen flex items-center justify-center relative px-6" id="hero">
    <div class="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left side - Text content -->
        <div class="space-y-8 animate-slide-left">
            <h1 class="text-5xl lg:text-7xl font-bold leading-tight animate-slide-up" style="animation-delay: 0.5s;">
                Hi, I'm 
                <span class="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Alex Johnson
                </span>
            </h1>

            <div class="animate-slide-up" style="animation-delay: 0.7s;">
                <p class="text-xl lg:text-2xl text-gray-300 leading-relaxed">
                    Hardware Engineer & Software Developer
                    <br>
                    <span class="text-lg text-purple-300">
                        Building the future with embedded systems & innovative web solutions
                    </span>
                </p>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 animate-slide-up" style="animation-delay: 0.9s;">
                <a href="projects.php" class="btn-primary btn-lg group">
                    View Projects
                    <i class="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </a>

                <button onclick="downloadResume()" class="btn-outline btn-lg group">
                    <i class="fas fa-download mr-2 group-hover:scale-110 transition-transform"></i>
                    Download Resume
                </button>
            </div>
        </div>

        <!-- Right side - Profile image -->
        <div class="flex justify-center lg:justify-end animate-slide-right" style="animation-delay: 0.3s;">
            <div class="relative animate-float">
                <!-- Glowing background -->
                <div class="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full blur-2xl opacity-50 scale-110 animate-pulse"></div>
                
                <!-- Profile image -->
                <img src="figma:asset/9b52797489e257af1d19a9cc681f094c225eebfd.png" 
                     alt="Alex Johnson" 
                     class="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-purple-400/30 shadow-2xl hover:scale-105 hover:rotate-3 transition-transform duration-300">
                
                <!-- Floating elements around image -->
                <div class="floating-elements">
                    <div class="floating-element bg-gradient-to-r from-blue-400 to-purple-400" style="top: 10%; left: 15%; animation-delay: 0s;"></div>
                    <div class="floating-element bg-gradient-to-r from-purple-400 to-pink-400" style="top: 20%; right: 20%; animation-delay: 0.5s;"></div>
                    <div class="floating-element bg-gradient-to-r from-pink-400 to-blue-400" style="bottom: 30%; left: 10%; animation-delay: 1s;"></div>
                    <div class="floating-element bg-gradient-to-r from-blue-400 to-purple-400" style="bottom: 15%; right: 15%; animation-delay: 1.5s;"></div>
                    <div class="floating-element bg-gradient-to-r from-purple-400 to-pink-400" style="top: 50%; left: 5%; animation-delay: 2s;"></div>
                    <div class="floating-element bg-gradient-to-r from-pink-400 to-blue-400" style="top: 40%; right: 10%; animation-delay: 2.5s;"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in" style="animation-delay: 1.5s;">
        <div class="scroll-indicator">
            <div class="scroll-indicator-inner"></div>
        </div>
    </div>
</section>