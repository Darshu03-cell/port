/* Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    overflow-x: hidden;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
}

/* Utility Classes */
.text-center { text-align: center; }
.text-left { text-align: left; }
.text-right { text-align: right; }

.flex { display: flex; }
.inline-flex { display: inline-flex; }
.grid { display: grid; }
.hidden { display: none; }
.block { display: block; }
.inline-block { display: inline-block; }

.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.items-end { align-items: flex-end; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.justify-end { justify-content: flex-end; }

.flex-col { flex-direction: column; }
.flex-1 { flex: 1; }

.space-x-2 > * + * { margin-left: 0.5rem; }
.space-x-4 > * + * { margin-left: 1rem; }
.space-x-8 > * + * { margin-left: 2rem; }
.space-y-3 > * + * { margin-top: 0.75rem; }
.space-y-4 > * + * { margin-top: 1rem; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-8 > * + * { margin-top: 2rem; }

.gap-2 { gap: 0.5rem; }
.gap-4 { gap: 1rem; }
.gap-8 { gap: 2rem; }
.gap-12 { gap: 3rem; }

.w-full { width: 100%; }
.h-full { height: 100%; }
.min-h-screen { min-height: 100vh; }

.relative { position: relative; }
.absolute { position: absolute; }
.fixed { position: fixed; }
.inset-0 { top: 0; right: 0; bottom: 0; left: 0; }

.z-0 { z-index: 0; }
.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
.z-50 { z-index: 50; }

.overflow-hidden { overflow: hidden; }
.overflow-x-hidden { overflow-x: hidden; }

.pointer-events-none { pointer-events: none; }

.transition-all { transition: all 0.3s ease; }
.transition-colors { transition: color 0.3s ease; }
.transition-transform { transition: transform 0.3s ease; }
.transition-opacity { transition: opacity 0.3s ease; }

.hover\:scale-105:hover { transform: scale(1.05); }
.hover\:scale-110:hover { transform: scale(1.1); }
.hover\:rotate-3:hover { transform: rotate(3deg); }
.hover\:translate-x-1:hover { transform: translateX(0.25rem); }

.group:hover .group-hover\:scale-110 { transform: scale(1.1); }
.group:hover .group-hover\:scale-x-100 { transform: scaleX(1); }
.group:hover .group-hover\:translate-x-1 { transform: translateX(0.25rem); }
.group:hover .group-hover\:opacity-100 { opacity: 1; }
.group:hover .group-hover\:text-purple-300 { color: rgb(196 181 253); }

/* Grid Layouts */
.grid.md\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid.lg\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid.lg\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }

/* Background Gradients */
.bg-gradient-to-br { background: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
.bg-gradient-to-r { background: linear-gradient(to right, var(--tw-gradient-stops)); }
.bg-gradient-to-t { background: linear-gradient(to top, var(--tw-gradient-stops)); }

.from-slate-900 { --tw-gradient-from: rgb(15 23 42); --tw-gradient-to: rgb(15 23 42 / 0); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.via-purple-900 { --tw-gradient-to: rgb(88 28 135 / 0); --tw-gradient-stops: var(--tw-gradient-from), rgb(88 28 135), var(--tw-gradient-to); }
.to-slate-900 { --tw-gradient-to: rgb(15 23 42); }

.from-blue-400 { --tw-gradient-from: rgb(96 165 250); --tw-gradient-to: rgb(96 165 250 / 0); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.via-purple-400 { --tw-gradient-to: rgb(196 181 253 / 0); --tw-gradient-stops: var(--tw-gradient-from), rgb(196 181 253), var(--tw-gradient-to); }
.to-pink-400 { --tw-gradient-to: rgb(244 114 182); }

.from-blue-600 { --tw-gradient-from: rgb(37 99 235); --tw-gradient-to: rgb(37 99 235 / 0); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.via-purple-600 { --tw-gradient-to: rgb(147 51 234 / 0); --tw-gradient-stops: var(--tw-gradient-from), rgb(147 51 234), var(--tw-gradient-to); }
.to-pink-600 { --tw-gradient-to: rgb(219 39 119); }

.bg-clip-text { background-clip: text; -webkit-background-clip: text; }
.text-transparent { color: transparent; }

/* Colors */
.text-white { color: rgb(255 255 255); }
.text-gray-300 { color: rgb(209 213 219); }
.text-gray-400 { color: rgb(156 163 175); }
.text-purple-300 { color: rgb(196 181 253); }
.text-purple-400 { color: rgb(167 139 250); }
.text-blue-300 { color: rgb(147 197 253); }
.text-blue-400 { color: rgb(96 165 250); }
.text-red-400 { color: rgb(248 113 113); }
.text-green-400 { color: rgb(74 222 128); }
.text-yellow-400 { color: rgb(250 204 21); }

.bg-white { background-color: rgb(255 255 255); }
.bg-slate-700 { background-color: rgb(51 65 85); }
.bg-slate-800 { background-color: rgb(30 41 59); }
.bg-slate-900 { background-color: rgb(15 23 42); }
.bg-purple-400 { background-color: rgb(167 139 250); }
.bg-purple-500 { background-color: rgb(139 92 246); }
.bg-purple-600 { background-color: rgb(147 51 234); }

.border { border-width: 1px; }
.border-purple-400 { border-color: rgb(167 139 250); }
.border-purple-500 { border-color: rgb(139 92 246); }

.rounded { border-radius: 0.25rem; }
.rounded-lg { border-radius: 0.5rem; }
.rounded-full { border-radius: 9999px; }

/* Typography */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; }
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
.text-5xl { font-size: 3rem; line-height: 1; }
.text-6xl { font-size: 3.75rem; line-height: 1; }
.text-7xl { font-size: 4.5rem; line-height: 1; }

.font-bold { font-weight: 700; }
.font-semibold { font-weight: 600; }
.font-medium { font-weight: 500; }

.leading-tight { line-height: 1.25; }
.leading-relaxed { line-height: 1.625; }

/* Spacing */
.p-1 { padding: 0.25rem; }
.p-2 { padding: 0.5rem; }
.p-4 { padding: 1rem; }
.p-6 { padding: 1.5rem; }
.p-8 { padding: 2rem; }
.p-12 { padding: 3rem; }

.px-4 { padding-left: 1rem; padding-right: 1rem; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
.px-8 { padding-left: 2rem; padding-right: 2rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
.py-4 { padding-top: 1rem; padding-bottom: 1rem; }
.py-20 { padding-top: 5rem; padding-bottom: 5rem; }

.pt-24 { padding-top: 6rem; }
.pb-12 { padding-bottom: 3rem; }

.m-0 { margin: 0; }
.mt-2 { margin-top: 0.5rem; }
.mt-4 { margin-top: 1rem; }
.mb-2 { margin-top: 0.5rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-8 { margin-bottom: 2rem; }
.mb-12 { margin-bottom: 3rem; }
.mb-16 { margin-bottom: 4rem; }
.mr-1 { margin-right: 0.25rem; }
.mr-2 { margin-right: 0.5rem; }
.mr-3 { margin-right: 0.75rem; }
.mr-4 { margin-right: 1rem; }
.ml-2 { margin-left: 0.5rem; }

.mx-auto { margin-left: auto; margin-right: auto; }

.-bottom-1 { bottom: -0.25rem; }
.bottom-4 { bottom: 1rem; }
.bottom-8 { bottom: 2rem; }
.bottom-15 { bottom: 3.75rem; }
.bottom-30 { bottom: 7.5rem; }
.top-4 { top: 1rem; }
.top-0 { top: 0; }
.left-0 { left: 0; }
.left-4 { left: 1rem; }
.left-5 { left: 1.25rem; }
.left-10 { left: 2.5rem; }
.left-15 { left: 3.75rem; }
.left-1\/2 { left: 50%; }
.right-0 { right: 0; }
.right-4 { right: 1rem; }
.right-10 { right: 2.5rem; }
.right-15 { right: 3.75rem; }
.right-20 { right: 5rem; }

.transform { transform: translateZ(0); }
.-translate-x-1\/2 { transform: translateX(-50%); }
.-translate-y-1\/2 { transform: translateY(-50%); }
.scale-x-0 { transform: scaleX(0); }
.scale-110 { transform: scale(1.1); }

/* Sizing */
.w-1 { width: 0.25rem; }
.w-3 { width: 0.75rem; }
.w-4 { width: 1rem; }
.w-5 { width: 1.25rem; }
.w-6 { width: 1.5rem; }
.w-8 { width: 2rem; }
.w-10 { width: 2.5rem; }
.w-12 { width: 3rem; }
.w-16 { width: 4rem; }
.w-20 { width: 5rem; }
.w-32 { width: 8rem; }
.w-80 { width: 20rem; }
.w-96 { width: 24rem; }

.h-1 { height: 0.25rem; }
.h-2 { height: 0.5rem; }
.h-3 { height: 0.75rem; }
.h-4 { height: 1rem; }
.h-5 { height: 1.25rem; }
.h-6 { height: 1.5rem; }
.h-8 { height: 2rem; }
.h-10 { height: 2.5rem; }
.h-12 { height: 3rem; }
.h-16 { height: 4rem; }
.h-20 { height: 5rem; }
.h-32 { height: 8rem; }
.h-48 { height: 12rem; }
.h-80 { height: 20rem; }
.h-96 { height: 24rem; }

.max-w-md { max-width: 28rem; }
.max-w-3xl { max-width: 48rem; }
.max-w-6xl { max-width: 72rem; }

/* Shadows */
.shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }

/* Backdrop */
.backdrop-blur-sm { backdrop-filter: blur(4px); }
.backdrop-blur-md { backdrop-filter: blur(12px); }

/* Opacity */
.opacity-0 { opacity: 0; }
.opacity-50 { opacity: 0.5; }

/* Object */
.object-cover { object-fit: cover; }

/* Custom Components */

/* Header */
.header-transparent {
    background: transparent;
}

.header-scrolled {
    background: rgba(15, 23, 42, 0.8);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(147, 51, 234, 0.2);
}

.nav-link.active {
    color: rgb(167 139 250);
}

.nav-link.active .nav-underline {
    transform: scaleX(1);
}

.nav-underline {
    transition: transform 0.3s ease;
}

/* Buttons */
.btn-primary {
    background: linear-gradient(to right, rgb(147 51 234), rgb(219 39 119));
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    border: none;
    font-weight: 600;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    transition: all 0.3s ease;
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

.btn-primary:hover {
    background: linear-gradient(to right, rgb(126 34 206), rgb(190 24 93));
    transform: translateY(-2px);
}

.btn-primary.btn-lg {
    padding: 1rem 2rem;
    font-size: 1.125rem;
}

.btn-primary.btn-sm {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
}

.btn-outline {
    border: 1px solid rgb(167 139 250);
    color: rgb(196 181 253);
    background: transparent;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    transition: all 0.3s ease;
    cursor: pointer;
}

.btn-outline:hover {
    background: rgba(167, 139, 250, 0.1);
    color: white;
}

.btn-outline.btn-lg {
    padding: 1rem 2rem;
    font-size: 1.125rem;
}

.btn-secondary {
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(4px);
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 500;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    transition: all 0.3s ease;
    cursor: pointer;
}

.btn-secondary:hover {
    background: rgba(255, 255, 255, 0.3);
}

.btn-secondary.btn-sm {
    padding: 0.375rem 0.75rem;
    font-size: 0.875rem;
}

/* Cards */
.card {
    background: linear-gradient(135deg, rgba(51, 65, 85, 0.5), rgba(30, 41, 59, 0.5));
    border: 1px solid rgba(147, 51, 234, 0.2);
    border-radius: 0.5rem;
    backdrop-filter: blur(4px);
    transition: all 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    border-color: rgba(147, 51, 234, 0.4);
}

.card-content {
    position: relative;
    z-index: 1;
}

/* Project Cards */
.project-card {
    transition: all 0.6s ease;
}

.project-card:hover {
    transform: translateY(-10px);
}

.project-card-inner {
    height: 100%;
    transition: all 0.3s ease;
}

.project-overlay {
    transition: opacity 0.3s ease;
}

.project-actions {
    transition: opacity 0.3s ease;
}

/* Badges */
.badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
    display: inline-block;
}

.badge-hardware {
    background: rgba(96, 165, 250, 0.2);
    border: 1px solid rgba(96, 165, 250, 0.5);
    color: rgb(147 197 253);
}

.badge-software {
    background: rgba(167, 139, 250, 0.2);
    border: 1px solid rgba(167, 139, 250, 0.5);
    color: rgb(196 181 253);
}

.badge-tech {
    background: rgba(51, 65, 85, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    color: rgb(209 213 219);
}

.badge-featured {
    background: linear-gradient(to right, rgb(217 119 6), rgb(234 88 12));
    color: white;
}

/* Skills */
.skills-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.skill-badge {
    padding: 0.375rem 0.75rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    border: 1px solid;
    transition: all 0.3s ease;
    opacity: 0;
    transform: scale(0);
}

.skill-hardware {
    background: rgba(96, 165, 250, 0.1);
    border-color: rgba(96, 165, 250, 0.3);
    color: rgb(147 197 253);
}

.skill-hardware:hover {
    background: rgba(96, 165, 250, 0.2);
}

.skill-software {
    background: rgba(167, 139, 250, 0.1);
    border-color: rgba(167, 139, 250, 0.3);
    color: rgb(196 181 253);
}

.skill-software:hover {
    background: rgba(167, 139, 250, 0.2);
}

/* Icons */
.icon-container {
    width: 3rem;
    height: 3rem;
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Forms */
.form-group {
    position: relative;
}

.form-input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(51, 65, 85, 0.5);
    border: 1px solid rgba(147, 51, 234, 0.3);
    border-radius: 0.5rem;
    color: white;
    transition: all 0.3s ease;
}

.form-input:focus {
    outline: none;
    border-color: rgb(167 139 250);
    box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.1);
}

.form-input::placeholder {
    color: rgb(156 163 175);
}

.form-icon {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    color: rgb(167 139 250);
    pointer-events: none;
}

.password-toggle {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: none;
    color: rgb(167 139 250);
    cursor: pointer;
    padding: 0;
}

.password-toggle:hover {
    color: rgb(196 181 253);
}

/* Contact */
.contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    text-decoration: none;
    transition: all 0.3s ease;
    cursor: pointer;
}

.contact-item:hover {
    transform: translateX(10px);
}

.social-link {
    width: 3rem;
    height: 3rem;
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    text-decoration: none;
    transition: all 0.3s ease;
}

.social-github {
    background: linear-gradient(to right, rgb(75 85 99), rgb(55 65 81));
}

.social-linkedin {
    background: linear-gradient(to right, rgb(37 99 235), rgb(29 78 216));
}

.social-twitter {
    background: linear-gradient(to right, rgb(96 165 250), rgb(59 130 246));
}

.social-link:hover {
    transform: scale(1.2) rotate(5deg);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.contact-map {
    height: 16rem;
    border-radius: 0.5rem;
    overflow: hidden;
    opacity: 0;
    transition: opacity 1s ease;
}

.contact-map-inner {
    background: linear-gradient(135deg, rgba(30, 58, 138, 0.2), rgba(88, 28, 135, 0.2), rgba(157, 23, 77, 0.2));
    backdrop-filter: blur(4px);
    height: 100%;
    position: relative;
}

/* Resume */
.resume-download-card {
    background: linear-gradient(to right, rgba(51, 65, 85, 0.5), rgba(30, 41, 59, 0.5));
}

.resume-icon {
    width: 5rem;
    height: 5rem;
    background: linear-gradient(to right, rgb(147 51 234), rgb(219 39 119));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.experience-item {
    border-left: 2px solid rgba(96, 165, 250, 0.3);
    padding-left: 1rem;
}

.certification-item {
    background: rgba(167, 139, 250, 0.1);
    padding: 1rem;
    border-radius: 0.5rem;
    border: 1px solid rgba(167, 139, 250, 0.2);
}

.achievement-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.achievement-number {
    width: 2rem;
    height: 2rem;
    background: rgba(219, 39, 119, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgb(244 114 182);
    font-weight: 700;
}

/* Authentication */
.auth-container {
    position: relative;
}

.auth-toggle {
    background: transparent;
    color: rgb(156 163 175);
    border: none;
    cursor: pointer;
}

.auth-toggle.active {
    background: linear-gradient(to right, rgb(147 51 234), rgb(219 39 119));
    color: white;
}

.auth-form {
    display: none;
}

.auth-form.active {
    display: block;
}

.requirement {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.requirement.met i {
    color: rgb(74 222 128);
}

.requirement.met span {
    color: rgb(74 222 128);
}

.progress-bar {
    width: 100%;
    height: 0.5rem;
    background: rgba(51, 65, 85, 0.5);
    border-radius: 0.25rem;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    transition: all 0.3s ease;
    border-radius: 0.25rem;
}

/* Filters */
.filter-btn {
    text-decoration: none;
    border: 1px solid rgba(167, 139, 250, 0.3);
    color: rgb(196 181 253);
}

.filter-btn.active {
    background: linear-gradient(to right, rgb(147 51 234), rgb(219 39 119));
    color: white;
    border-color: transparent;
}

.filter-btn:hover {
    background: rgba(167, 139, 250, 0.1);
}

.view-btn {
    border: 1px solid rgba(167, 139, 250, 0.3);
    color: rgb(196 181 253);
    text-decoration: none;
}

.view-btn.active {
    background: rgb(147 51 234);
    color: white;
}

/* Floating Elements */
.floating-elements {
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.floating-element {
    position: absolute;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    animation: float 3s ease-in-out infinite;
}

.scroll-indicator {
    width: 1.5rem;
    height: 2.5rem;
    border: 2px solid rgb(167 139 250);
    border-radius: 9999px;
    display: flex;
    justify-content: center;
    animation: bounce 2s ease-in-out infinite;
}

.scroll-indicator-inner {
    width: 0.25rem;
    height: 0.75rem;
    background: rgb(167 139 250);
    border-radius: 9999px;
    margin-top: 0.5rem;
    animation: scroll 2s ease-in-out infinite;
}

/* Animations */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp {
    from { 
        opacity: 0; 
        transform: translateY(30px); 
    }
    to { 
        opacity: 1; 
        transform: translateY(0); 
    }
}

@keyframes slideDown {
    from { 
        opacity: 0; 
        transform: translateY(-30px); 
    }
    to { 
        opacity: 1; 
        transform: translateY(0); 
    }
}

@keyframes slideLeft {
    from { 
        opacity: 0; 
        transform: translateX(-50px); 
    }
    to { 
        opacity: 1; 
        transform: translateX(0); 
    }
}

@keyframes slideRight {
    from { 
        opacity: 0; 
        transform: translateX(50px); 
    }
    to { 
        opacity: 1; 
        transform: translateX(0); 
    }
}

@keyframes scaleUp {
    from { 
        opacity: 0; 
        transform: scale(0.9); 
    }
    to { 
        opacity: 1; 
        transform: scale(1); 
    }
}

@keyframes float {
    0%, 100% { 
        transform: translateY(0px) scale(1); 
        opacity: 0.5; 
    }
    50% { 
        transform: translateY(-20px) scale(1.5); 
        opacity: 1; 
    }
}

@keyframes bounce {
    0%, 100% { 
        transform: translateY(0); 
    }
    50% { 
        transform: translateY(10px); 
    }
}

@keyframes scroll {
    0%, 100% { 
        transform: translateY(0); 
    }
    50% { 
        transform: translateY(12px); 
    }
}

@keyframes spin-slow {
    from { 
        transform: rotate(0deg); 
    }
    to { 
        transform: rotate(360deg); 
    }
}

@keyframes pulse {
    0%, 100% { 
        opacity: 1; 
    }
    50% { 
        opacity: 0.5; 
    }
}

/* Animation Classes */
.animate-fade-in {
    animation: fadeIn 0.8s ease-out forwards;
}

.animate-slide-up {
    animation: slideUp 0.8s ease-out forwards;
}

.animate-slide-down {
    animation: slideDown 0.8s ease-out forwards;
}

.animate-slide-left {
    animation: slideLeft 1s ease-out forwards;
}

.animate-slide-right {
    animation: slideRight 1s ease-out forwards;
}

.animate-scale-up {
    animation: scaleUp 0.8s ease-out forwards;
}

.animate-float {
    animation: float 6s ease-in-out infinite;
}

.animate-spin-slow {
    animation: spin-slow 20s linear infinite;
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
}

.animate-on-scroll.visible {
    opacity: 1;
    transform: translateY(0);
}

.animate-skill {
    animation: scaleUp 0.5s ease-out forwards;
}

/* Responsive */
@media (max-width: 768px) {
    .text-5xl { font-size: 2.25rem; line-height: 2.5rem; }
    .text-7xl { font-size: 3rem; line-height: 1; }
    
    .grid.md\:grid-cols-2 { grid-template-columns: 1fr; }
    
    .space-x-8 > * + * { margin-left: 1rem; }
    
    .px-6 { padding-left: 1rem; padding-right: 1rem; }
    
    .gap-12 { gap: 2rem; }
    
    .w-80 { width: 18rem; }
    .h-80 { height: 18rem; }
}

@media (min-width: 1024px) {
    .lg\:text-5xl { font-size: 3rem; line-height: 1; }
    .lg\:text-6xl { font-size: 3.75rem; line-height: 1; }
    .lg\:text-7xl { font-size: 4.5rem; line-height: 1; }
    .lg\:text-2xl { font-size: 1.5rem; line-height: 2rem; }
    
    .lg\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
    .lg\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
    
    .lg\:justify-end { justify-content: flex-end; }
    
    .lg\:w-96 { width: 24rem; }
    .lg\:h-96 { height: 24rem; }
    .lg\:w-1\/3 { width: 33.333333%; }
    .lg\:w-2\/3 { width: 66.666667%; }
    .lg\:h-full { height: 100%; }
    
    .lg\:flex-row { flex-direction: row; }
    
    .lg\:p-12 { padding: 3rem; }
}