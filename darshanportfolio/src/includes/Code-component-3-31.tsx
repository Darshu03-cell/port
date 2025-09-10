<section class="py-20 px-6">
    <div class="container mx-auto">
        <div class="text-center mb-16 animate-on-scroll">
            <h2 class="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Featured Projects
            </h2>
            <p class="text-xl text-gray-300 max-w-3xl mx-auto">
                Explore my latest work spanning hardware engineering and software development
            </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <?php 
            $featuredProjects = [
                [
                    'title' => 'Smart IoT Home Automation',
                    'description' => 'Complete home automation system with Arduino, sensors, and mobile app control.',
                    'image' => 'https://images.unsplash.com/photo-1702390796625-6dd9b46b1c0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb3QlMjBzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc1NzQ4NDIxMXww&ixlib=rb-4.1.0&q=80&w=1080',
                    'category' => 'Hardware',
                    'technologies' => ['Arduino', 'IoT', 'React Native', 'Firebase']
                ],
                [
                    'title' => 'Real-time Data Dashboard',
                    'description' => 'Interactive dashboard for visualizing sensor data with live updates and analytics.',
                    'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc0NDE1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
                    'category' => 'Software',
                    'technologies' => ['React', 'D3.js', 'Node.js', 'WebSocket']
                ],
                [
                    'title' => 'Embedded Security System',
                    'description' => 'Advanced security system with facial recognition and remote monitoring capabilities.',
                    'image' => 'https://images.unsplash.com/photo-1744368191937-8fe5fde474a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTc0ODQyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                    'category' => 'Hardware',
                    'technologies' => ['Raspberry Pi', 'OpenCV', 'Python', 'TensorFlow']
                ],
                [
                    'title' => 'Mobile Fitness Tracker',
                    'description' => 'Cross-platform mobile app with wearable device integration and health analytics.',
                    'image' => 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbnxlbnwxfHx8fDE3NTc0MzYwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
                    'category' => 'Software',
                    'technologies' => ['React Native', 'BLE', 'SQLite', 'Chart.js']
                ],
                [
                    'title' => 'Arduino Weather Station',
                    'description' => 'Wireless weather monitoring system with cloud data logging and web interface.',
                    'image' => 'https://images.unsplash.com/photo-1651231960369-3c31ab2a490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwbWljcm9jb250cm9sbGVyJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzU3NDg0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
                    'category' => 'Hardware',
                    'technologies' => ['Arduino', 'WiFi', 'Sensors', 'AWS IoT']
                ],
                [
                    'title' => 'E-commerce Platform',
                    'description' => 'Full-stack e-commerce solution with payment integration and admin dashboard.',
                    'image' => 'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NTc0NjU5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                    'category' => 'Software',
                    'technologies' => ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind']
                ]
            ];

            foreach ($featuredProjects as $index => $project): ?>
            <div class="project-card group animate-on-scroll" style="animation-delay: <?php echo $index * 0.1; ?>s;">
                <div class="project-card-inner card overflow-hidden h-full">
                    <div class="relative overflow-hidden">
                        <img src="<?php echo $project['image']; ?>" 
                             alt="<?php echo $project['title']; ?>" 
                             class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110">
                        <div class="project-overlay absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute top-4 right-4">
                            <span class="badge <?php echo $project['category'] === 'Hardware' ? 'badge-hardware' : 'badge-software'; ?>">
                                <?php echo $project['category']; ?>
                            </span>
                        </div>
                        <div class="project-actions absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div class="flex gap-2">
                                <button class="btn-secondary btn-sm">
                                    <i class="fab fa-github mr-1"></i>
                                    Code
                                </button>
                                <button class="btn-secondary btn-sm">
                                    <i class="fas fa-external-link-alt mr-1"></i>
                                    Demo
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card-content p-6">
                        <h3 class="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                            <?php echo $project['title']; ?>
                        </h3>
                        <p class="text-gray-400 mb-4">
                            <?php echo $project['description']; ?>
                        </p>
                        
                        <div class="flex flex-wrap gap-2">
                            <?php foreach ($project['technologies'] as $tech): ?>
                            <span class="badge badge-tech">
                                <?php echo $tech; ?>
                            </span>
                            <?php endforeach; ?>
                        </div>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

        <div class="text-center animate-on-scroll">
            <a href="projects.php" class="btn-primary btn-lg group">
                View All Projects
                <i class="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </a>
        </div>
    </div>
</section>