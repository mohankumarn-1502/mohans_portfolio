// Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const sections = document.querySelectorAll('section');

    // Sticky Navbar & Background Change on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-dark/95', 'backdrop-blur-md', 'shadow-md');
            header.classList.remove('bg-transparent', 'py-4');
            header.classList.add('py-2');
        } else {
            header.classList.remove('bg-dark/95', 'backdrop-blur-md', 'shadow-md', 'py-2');
            header.classList.add('bg-transparent', 'py-4');
        }

        // Scroll Spy
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-primary'); // Remove active color (simplified for this design)
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-primary');
                link.classList.add('active');
            } else {
                link.classList.remove('text-primary');
            }
        });
    });

    // Mobile Menu Toggle
    menuBtn.addEventListener('click', () => {
        const icon = menuBtn.querySelector('ion-icon');
        mobileMenu.classList.toggle('hidden');

        if (mobileMenu.classList.contains('hidden')) {
            icon.setAttribute('name', 'menu-outline');
        } else {
            icon.setAttribute('name', 'close-outline');
        }
    });

    // Close Mobile Menu on Link Click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuBtn.querySelector('ion-icon').setAttribute('name', 'menu-outline');
        });
    });

    // Smooth Scroll for Anchors (Polyfill-like behavior if css scroll-smooth isn't enough or for specific control)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
});
