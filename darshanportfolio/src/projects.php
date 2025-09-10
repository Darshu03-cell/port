<?php
session_start();
$page = 'projects';
$filter = isset($_GET['filter']) ? $_GET['filter'] : 'all';
$view = isset($_GET['view']) ? $_GET['view'] : 'grid';

// Projects data
$projects = [
    [
        'id' => 1,
        'title' => 'Smart IoT Home Automation',
        'description' => 'Complete home automation system with Arduino, sensors, and mobile app control. Features voice control, energy monitoring, and remote access capabilities.',
        'image' => 'https://images.unsplash.com/photo-1702390796625-6dd9b46b1c0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb3QlMjBzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc1NzQ4NDIxMXww&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'hardware',
        'technologies' => ['Arduino', 'IoT', 'React Native', 'Firebase', 'ESP32', 'MQTT'],
        'github' => 'https://github.com/alexjohnson/iot-home',
        'demo' => 'https://iot-home-demo.com',
        'featured' => true
    ],
    [
        'id' => 2,
        'title' => 'Real-time Data Dashboard',
        'description' => 'Interactive dashboard for visualizing sensor data with live updates, analytics, and customizable widgets. Built with modern web technologies.',
        'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc0NDE1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'software',
        'technologies' => ['React', 'D3.js', 'Node.js', 'WebSocket', 'MongoDB', 'TypeScript'],
        'github' => 'https://github.com/alexjohnson/dashboard',
        'demo' => 'https://dashboard-demo.com',
        'featured' => true
    ],
    [
        'id' => 3,
        'title' => 'Embedded Security System',
        'description' => 'Advanced security system with facial recognition, motion detection, and remote monitoring capabilities using edge computing.',
        'image' => 'https://images.unsplash.com/photo-1744368191937-8fe5fde474a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTc0ODQyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'hardware',
        'technologies' => ['Raspberry Pi', 'OpenCV', 'Python', 'TensorFlow', 'RTSP', 'Edge AI'],
        'github' => 'https://github.com/alexjohnson/security-system',
        'demo' => 'https://security-demo.com',
        'featured' => true
    ],
    [
        'id' => 4,
        'title' => 'Mobile Fitness Tracker',
        'description' => 'Cross-platform mobile app with wearable device integration, health analytics, and social features for fitness enthusiasts.',
        'image' => 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbnxlbnwxfHx8fDE3NTc0MzYwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'software',
        'technologies' => ['React Native', 'BLE', 'SQLite', 'Chart.js', 'Firebase', 'HealthKit'],
        'github' => 'https://github.com/alexjohnson/fitness-tracker',
        'demo' => 'https://fitness-demo.com',
        'featured' => true
    ],
    [
        'id' => 5,
        'title' => 'Arduino Weather Station',
        'description' => 'Wireless weather monitoring system with cloud data logging, web interface, and mobile notifications for weather alerts.',
        'image' => 'https://images.unsplash.com/photo-1651231960369-3c31ab2a490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwbWljcm9jb250cm9sbGVyJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzU3NDg0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'hardware',
        'technologies' => ['Arduino', 'WiFi', 'Sensors', 'AWS IoT', 'Python', 'API'],
        'github' => 'https://github.com/alexjohnson/weather-station',
        'demo' => 'https://weather-demo.com',
        'featured' => true
    ],
    [
        'id' => 6,
        'title' => 'E-commerce Platform',
        'description' => 'Full-stack e-commerce solution with payment integration, admin dashboard, inventory management, and analytics.',
        'image' => 'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NTc0NjU5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'software',
        'technologies' => ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind', 'Prisma', 'Vercel'],
        'github' => 'https://github.com/alexjohnson/ecommerce',
        'demo' => 'https://ecommerce-demo.com',
        'featured' => true
    ],
    [
        'id' => 7,
        'title' => 'AI-Powered Assistant',
        'description' => 'Intelligent assistant using machine learning for natural language processing and task automation.',
        'image' => 'https://images.unsplash.com/photo-1564707944519-7a116ef3841c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhaSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3NDg0MzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'software',
        'technologies' => ['Python', 'TensorFlow', 'NLP', 'FastAPI', 'Docker', 'AWS'],
        'github' => 'https://github.com/alexjohnson/ai-assistant',
        'demo' => 'https://ai-demo.com',
        'featured' => false
    ],
    [
        'id' => 8,
        'title' => 'Blockchain Voting System',
        'description' => 'Secure voting platform using blockchain technology for transparency and immutability.',
        'image' => 'https://images.unsplash.com/photo-1590285836796-f772deafabfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwY3J5cHRvY3VycmVuY3klMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NzQ0NTcwNHww&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'software',
        'technologies' => ['Solidity', 'Web3', 'React', 'Ethereum', 'MetaMask', 'IPFS'],
        'github' => 'https://github.com/alexjohnson/blockchain-voting',
        'demo' => 'https://voting-demo.com',
        'featured' => false
    ],
    [
        'id' => 9,
        'title' => 'VR Training Simulator',
        'description' => 'Virtual reality training application for industrial safety procedures and equipment operation.',
        'image' => 'https://images.unsplash.com/photo-1660190366607-9b192135e0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMHZyJTIwaGVhZHNldHxlbnwxfHx8fDE3NTc0ODQzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'category' => 'software',
        'technologies' => ['Unity', 'C#', 'VR SDK', '3D Modeling', 'Oculus', 'SteamVR'],
        'github' => 'https://github.com/alexjohnson/vr-training',
        'demo' => 'https://vr-demo.com',
        'featured' => false
    ]
];

// Filter projects
$filtered_projects = $filter === 'all' ? $projects : array_filter($projects, function($project) use ($filter) {
    return $project['category'] === $filter;
});
?>
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projects - Alex Johnson Portfolio</title>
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
        
        <main class="min-h-screen pt-24 pb-12 px-6 opacity-0 animate-fade-in">
            <div class="container mx-auto">
                <!-- Header -->
                <div class="mb-12 animate-slide-up">
                    <a href="index.php" class="inline-flex items-center mb-6 px-4 py-2 border border-purple-400 text-purple-300 hover:bg-purple-400/10 rounded-lg transition-colors">
                        <i class="fas fa-arrow-left mr-2"></i>
                        Back to Home
                    </a>
                    
                    <h1 class="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        All Projects
                    </h1>
                    <p class="text-xl text-gray-300 max-w-3xl">
                        Explore my complete portfolio of hardware and software projects, showcasing innovation and technical expertise.
                    </p>
                </div>

                <!-- Filters and View Controls -->
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-slide-up" style="animation-delay: 0.2s;">
                    <div class="flex flex-wrap gap-2">
                        <a href="?filter=all&view=<?php echo $view; ?>" 
                           class="filter-btn <?php echo $filter === 'all' ? 'active' : ''; ?> inline-flex items-center px-4 py-2 rounded-lg transition-colors">
                            <i class="fas fa-filter mr-2"></i>
                            All Projects (<?php echo count($projects); ?>)
                        </a>
                        <a href="?filter=hardware&view=<?php echo $view; ?>" 
                           class="filter-btn <?php echo $filter === 'hardware' ? 'active' : ''; ?> inline-flex items-center px-4 py-2 rounded-lg transition-colors">
                            <i class="fas fa-filter mr-2"></i>
                            Hardware (<?php echo count(array_filter($projects, function($p) { return $p['category'] === 'hardware'; })); ?>)
                        </a>
                        <a href="?filter=software&view=<?php echo $view; ?>" 
                           class="filter-btn <?php echo $filter === 'software' ? 'active' : ''; ?> inline-flex items-center px-4 py-2 rounded-lg transition-colors">
                            <i class="fas fa-filter mr-2"></i>
                            Software (<?php echo count(array_filter($projects, function($p) { return $p['category'] === 'software'; })); ?>)
                        </a>
                    </div>

                    <div class="flex gap-2">
                        <a href="?filter=<?php echo $filter; ?>&view=grid" 
                           class="view-btn <?php echo $view === 'grid' ? 'active' : ''; ?> p-2 rounded transition-colors">
                            <i class="fas fa-th"></i>
                        </a>
                        <a href="?filter=<?php echo $filter; ?>&view=list" 
                           class="view-btn <?php echo $view === 'list' ? 'active' : ''; ?> p-2 rounded transition-colors">
                            <i class="fas fa-list"></i>
                        </a>
                    </div>
                </div>

                <!-- Projects Grid/List -->
                <div class="projects-container <?php echo $view === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'; ?> animate-fade-in" style="animation-delay: 0.4s;">
                    <?php foreach ($filtered_projects as $index => $project): ?>
                    <div class="project-card group <?php echo $view === 'list' ? 'flex flex-col lg:flex-row' : ''; ?>" 
                         style="animation-delay: <?php echo 0.1 * $index; ?>s;">
                        <div class="project-card-inner bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/20 backdrop-blur-sm overflow-hidden rounded-lg h-full">
                            <div class="relative overflow-hidden <?php echo $view === 'list' ? 'lg:w-1/3' : ''; ?>">
                                <img src="<?php echo $project['image']; ?>" 
                                     alt="<?php echo $project['title']; ?>" 
                                     class="w-full <?php echo $view === 'list' ? 'h-48 lg:h-full' : 'h-48'; ?> object-cover transition-transform duration-300 group-hover:scale-110">
                                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div class="absolute top-4 right-4">
                                    <span class="badge <?php echo $project['category'] === 'hardware' ? 'badge-hardware' : 'badge-software'; ?>">
                                        <?php echo ucfirst($project['category']); ?>
                                    </span>
                                </div>
                                <div class="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div class="flex gap-2">
                                        <a href="<?php echo $project['github']; ?>" target="_blank" 
                                           class="btn-secondary btn-sm">
                                            <i class="fab fa-github mr-1"></i>
                                            Code
                                        </a>
                                        <a href="<?php echo $project['demo']; ?>" target="_blank" 
                                           class="btn-secondary btn-sm">
                                            <i class="fas fa-external-link-alt mr-1"></i>
                                            Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="p-6 <?php echo $view === 'list' ? 'lg:w-2/3' : ''; ?>">
                                <h3 class="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                                    <?php echo $project['title']; ?>
                                </h3>
                                <p class="text-gray-400 mb-4">
                                    <?php echo $project['description']; ?>
                                </p>
                                
                                <div class="flex flex-wrap gap-2 mb-4">
                                    <?php foreach ($project['technologies'] as $tech): ?>
                                    <span class="badge badge-tech">
                                        <?php echo $tech; ?>
                                    </span>
                                    <?php endforeach; ?>
                                </div>

                                <?php if ($project['featured']): ?>
                                <span class="badge badge-featured">
                                    Featured
                                </span>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                    <?php endforeach; ?>
                </div>

                <?php if (empty($filtered_projects)): ?>
                <div class="text-center py-20 animate-fade-in">
                    <p class="text-2xl text-gray-400">No projects found for the selected filter.</p>
                </div>
                <?php endif; ?>
            </div>
        </main>
    </div>

    <script src="assets/js/animations.js"></script>
    <script src="assets/js/main.js"></script>
</body>
</html>