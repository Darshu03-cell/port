<section id="about" class="py-20 px-6">
    <div class="container mx-auto">
        <div class="text-center mb-16 animate-on-scroll">
            <h2 class="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Me
            </h2>
            <p class="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                I'm a passionate engineer with expertise spanning both hardware and software domains. 
                With a strong foundation in embedded systems and modern web technologies, I bridge the gap 
                between physical and digital worlds to create innovative solutions.
            </p>
        </div>

        <div class="grid lg:grid-cols-3 gap-8 mb-16">
            <!-- Education -->
            <div class="card animate-on-scroll" style="animation-delay: 0.2s;">
                <div class="card-content p-6">
                    <div class="flex items-center mb-4">
                        <div class="icon-container bg-gradient-to-r from-blue-500 to-purple-500 mr-4">
                            <i class="fas fa-microchip text-white"></i>
                        </div>
                        <h3 class="text-xl font-semibold text-white">Education</h3>
                    </div>
                    <div class="space-y-3">
                        <div>
                            <h4 class="font-semibold text-purple-300">M.S. Electrical Engineering</h4>
                            <p class="text-gray-400">Stanford University • 2020-2022</p>
                        </div>
                        <div>
                            <h4 class="font-semibold text-purple-300">B.S. Computer Engineering</h4>
                            <p class="text-gray-400">UC Berkeley • 2016-2020</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Experience -->
            <div class="card animate-on-scroll" style="animation-delay: 0.4s;">
                <div class="card-content p-6">
                    <div class="flex items-center mb-4">
                        <div class="icon-container bg-gradient-to-r from-purple-500 to-pink-500 mr-4">
                            <i class="fas fa-bolt text-white"></i>
                        </div>
                        <h3 class="text-xl font-semibold text-white">Experience</h3>
                    </div>
                    <div class="space-y-3">
                        <div>
                            <h4 class="font-semibold text-purple-300">Senior Hardware Engineer</h4>
                            <p class="text-gray-400">TechCorp • 2022-Present</p>
                        </div>
                        <div>
                            <h4 class="font-semibold text-purple-300">Full-Stack Developer</h4>
                            <p class="text-gray-400">StartupXYZ • 2021-2022</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Achievements -->
            <div class="card animate-on-scroll" style="animation-delay: 0.6s;">
                <div class="card-content p-6">
                    <div class="flex items-center mb-4">
                        <div class="icon-container bg-gradient-to-r from-pink-500 to-red-500 mr-4">
                            <i class="fas fa-globe text-white"></i>
                        </div>
                        <h3 class="text-xl font-semibold text-white">Achievements</h3>
                    </div>
                    <div class="space-y-3">
                        <div>
                            <h4 class="font-semibold text-purple-300">50+ Projects Completed</h4>
                            <p class="text-gray-400">Hardware & Software</p>
                        </div>
                        <div>
                            <h4 class="font-semibold text-purple-300">5 Patents Filed</h4>
                            <p class="text-gray-400">IoT & Embedded Systems</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Skills Section -->
        <div class="grid lg:grid-cols-2 gap-8">
            <!-- Hardware Skills -->
            <div class="card animate-on-scroll" style="animation-delay: 0.3s;">
                <div class="card-content p-8">
                    <div class="flex items-center mb-6">
                        <i class="fas fa-microchip text-blue-400 mr-3 text-2xl"></i>
                        <h3 class="text-2xl font-semibold text-white">Hardware Skills</h3>
                    </div>
                    <div class="skills-container">
                        <?php 
                        $hardwareSkills = [
                            'Embedded Systems', 'Arduino', 'Raspberry Pi', 'IoT Development',
                            'Circuit Design', 'PCB Design', 'Microcontrollers', 'FPGA'
                        ];
                        foreach ($hardwareSkills as $index => $skill): ?>
                        <span class="skill-badge skill-hardware animate-skill" style="animation-delay: <?php echo $index * 0.1; ?>s;">
                            <?php echo $skill; ?>
                        </span>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>

            <!-- Software Skills -->
            <div class="card animate-on-scroll" style="animation-delay: 0.5s;">
                <div class="card-content p-8">
                    <div class="flex items-center mb-6">
                        <i class="fas fa-code text-purple-400 mr-3 text-2xl"></i>
                        <h3 class="text-2xl font-semibold text-white">Software Skills</h3>
                    </div>
                    <div class="skills-container">
                        <?php 
                        $softwareSkills = [
                            'React', 'Node.js', 'Python', 'C/C++', 'JavaScript', 'TypeScript',
                            'UI/UX Design', 'Web Development', 'Mobile Development', 'AI/ML'
                        ];
                        foreach ($softwareSkills as $index => $skill): ?>
                        <span class="skill-badge skill-software animate-skill" style="animation-delay: <?php echo $index * 0.1; ?>s;">
                            <?php echo $skill; ?>
                        </span>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>