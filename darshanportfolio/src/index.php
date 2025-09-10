<?php
session_start();
$page = 'home';
$current_section = isset($_GET['section']) ? $_GET['section'] : 'hero';
?>
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alex Johnson - Portfolio</title>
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
        
        <main class="main-content opacity-0 animate-fade-in">
            <?php include 'includes/hero.php'; ?>
            <?php include 'includes/about.php'; ?>
            <?php include 'includes/projects-preview.php'; ?>
            <?php include 'includes/resume.php'; ?>
            <?php include 'includes/contact.php'; ?>
        </main>
    </div>

    <script src="assets/js/animations.js"></script>
    <script src="assets/js/main.js"></script>
</body>
</html>