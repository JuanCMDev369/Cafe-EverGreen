// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidad del Menú Móvil
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animación opcional de las barras del botón hamburguesa
        menuToggle.classList.toggle('open');
    });

    // Cerrar el menú al hacer clic en un enlace (en móvil)
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('open');
        });
    });

    // Cambiar estilo de navbar al hacer scroll (para que se note más sobre fondos blancos)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

});
