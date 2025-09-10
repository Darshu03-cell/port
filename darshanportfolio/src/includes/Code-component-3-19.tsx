<header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 header-transparent" id="main-header">
    <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
        <div class="logo text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer animate-slide-down">
            <a href="index.php">Portfolio</a>
        </div>

        <div class="hidden md:flex space-x-8 animate-slide-down" style="animation-delay: 0.1s;">
            <a href="index.php" class="nav-link text-gray-300 hover:text-white transition-colors cursor-pointer relative group <?php echo $page === 'home' ? 'active' : ''; ?>">
                Home
                <div class="nav-underline absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </a>
            <a href="projects.php" class="nav-link text-gray-300 hover:text-white transition-colors cursor-pointer relative group <?php echo $page === 'projects' ? 'active' : ''; ?>">
                Projects
                <div class="nav-underline absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </a>
            <a href="index.php#about" class="nav-link text-gray-300 hover:text-white transition-colors cursor-pointer relative group scroll-link" data-target="about">
                About
                <div class="nav-underline absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </a>
            <a href="index.php#contact" class="nav-link text-gray-300 hover:text-white transition-colors cursor-pointer relative group scroll-link" data-target="contact">
                Contact
                <div class="nav-underline absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </a>
        </div>

        <div class="animate-slide-down" style="animation-delay: 0.2s;">
            <?php if (isset($_SESSION['user_logged_in']) && $_SESSION['user_logged_in']): ?>
                <div class="flex items-center space-x-4">
                    <span class="text-gray-300">Welcome, <?php echo isset($_SESSION['user_name']) ? $_SESSION['user_name'] : $_SESSION['user_email']; ?></span>
                    <a href="logout.php" class="btn-outline">Logout</a>
                </div>
            <?php else: ?>
                <a href="login.php" class="btn-primary">Login</a>
            <?php endif; ?>
        </div>

        <!-- Mobile menu button -->
        <button class="md:hidden text-white" id="mobile-menu-btn">
            <i class="fas fa-bars"></i>
        </button>
    </nav>

    <!-- Mobile menu -->
    <div class="mobile-menu md:hidden bg-slate-900/95 backdrop-blur-md border-t border-purple-500/20" id="mobile-menu" style="display: none;">
        <div class="container mx-auto px-6 py-4 space-y-4">
            <a href="index.php" class="block text-gray-300 hover:text-white transition-colors">Home</a>
            <a href="projects.php" class="block text-gray-300 hover:text-white transition-colors">Projects</a>
            <a href="index.php#about" class="block text-gray-300 hover:text-white transition-colors scroll-link" data-target="about">About</a>
            <a href="index.php#contact" class="block text-gray-300 hover:text-white transition-colors scroll-link" data-target="contact">Contact</a>
            <?php if (isset($_SESSION['user_logged_in']) && $_SESSION['user_logged_in']): ?>
                <a href="logout.php" class="block text-gray-300 hover:text-white transition-colors">Logout</a>
            <?php else: ?>
                <a href="login.php" class="block text-gray-300 hover:text-white transition-colors">Login</a>
            <?php endif; ?>
        </div>
    </div>
</header>