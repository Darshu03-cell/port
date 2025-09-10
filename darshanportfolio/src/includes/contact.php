<section id="contact" class="py-20 px-6">
    <div class="container mx-auto">
        <div class="text-center mb-16 animate-on-scroll">
            <h2 class="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Let's Connect
            </h2>
            <p class="text-xl text-gray-300 max-w-3xl mx-auto">
                Have a project in mind or want to collaborate? I'd love to hear from you!
            </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12">
            <!-- Contact Form -->
            <div class="animate-on-scroll" style="animation-delay: 0.2s;">
                <div class="card">
                    <div class="card-content p-8">
                        <h3 class="text-2xl font-semibold text-white mb-6">Send me a message</h3>
                        
                        <form id="contact-form" class="space-y-6">
                            <div class="grid md:grid-cols-2 gap-4">
                                <div class="form-group">
                                    <input type="text" name="name" placeholder="Your Name" required class="form-input">
                                </div>
                                <div class="form-group">
                                    <input type="email" name="email" placeholder="Your Email" required class="form-input">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <input type="text" name="subject" placeholder="Subject" required class="form-input">
                            </div>
                            
                            <div class="form-group">
                                <textarea name="message" placeholder="Your Message" required rows="5" class="form-input resize-none"></textarea>
                            </div>
                            
                            <button type="submit" class="btn-primary w-full group">
                                <i class="fas fa-paper-plane mr-2 group-hover:translate-x-1 transition-transform"></i>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Contact Info -->
            <div class="space-y-8 animate-on-scroll" style="animation-delay: 0.4s;">
                <div class="card">
                    <div class="card-content p-8">
                        <h3 class="text-2xl font-semibold text-white mb-6">Contact Information</h3>
                        
                        <div class="space-y-6">
                            <a href="mailto:alex.johnson@example.com" class="contact-item group">
                                <div class="icon-container bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:scale-110 transition-transform">
                                    <i class="fas fa-envelope text-white"></i>
                                </div>
                                <div>
                                    <p class="text-blue-300 font-semibold">Email</p>
                                    <p class="text-gray-300 group-hover:text-white transition-colors">alex.johnson@example.com</p>
                                </div>
                            </a>

                            <a href="tel:+15551234567" class="contact-item group">
                                <div class="icon-container bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:scale-110 transition-transform">
                                    <i class="fas fa-phone text-white"></i>
                                </div>
                                <div>
                                    <p class="text-blue-300 font-semibold">Phone</p>
                                    <p class="text-gray-300 group-hover:text-white transition-colors">+1 (555) 123-4567</p>
                                </div>
                            </a>

                            <div class="contact-item">
                                <div class="icon-container bg-gradient-to-r from-blue-500 to-cyan-500">
                                    <i class="fas fa-map-marker-alt text-white"></i>
                                </div>
                                <div>
                                    <p class="text-blue-300 font-semibold">Location</p>
                                    <p class="text-gray-300">San Francisco, CA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Social Links -->
                <div class="card">
                    <div class="card-content p-8">
                        <h3 class="text-2xl font-semibold text-white mb-6">Follow Me</h3>
                        
                        <div class="flex space-x-4">
                            <a href="https://github.com/alexjohnson" target="_blank" class="social-link social-github">
                                <i class="fab fa-github"></i>
                            </a>
                            <a href="https://linkedin.com/in/alexjohnson" target="_blank" class="social-link social-linkedin">
                                <i class="fab fa-linkedin"></i>
                            </a>
                            <a href="https://twitter.com/alexjohnson" target="_blank" class="social-link social-twitter">
                                <i class="fab fa-twitter"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Interactive Map Background -->
                <div class="contact-map animate-on-scroll" style="animation-delay: 0.6s;">
                    <div class="contact-map-inner">
                        <div class="flex items-center justify-center h-full">
                            <div class="text-center">
                                <i class="fas fa-map-marker-alt text-purple-400 text-6xl mb-4"></i>
                                <p class="text-xl font-semibold text-white">San Francisco Bay Area</p>
                                <p class="text-gray-300">Available for remote work worldwide</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>