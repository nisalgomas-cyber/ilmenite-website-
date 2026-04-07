document.addEventListener('DOMContentLoaded', () => {
    /* ── Header Scroll Effect ── */
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ── Mobile Menu ── */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks      = document.querySelector('.nav-links');

    function openMenu() {
        navLinks.classList.add('active');
        document.body.style.overflow = 'hidden';
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.classList.replace('fa-bars', 'fa-times');
    }

    function closeMenu() {
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.classList.replace('fa-times', 'fa-bars');
    }

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.contains('active') ? closeMenu() : openMenu();
        });

        /* Close menu when any nav link is tapped */
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) closeMenu();
            });
        });

        /* Close menu when clicking outside (on the dark overlay) */
        navLinks.addEventListener('click', (e) => {
            if (e.target === navLinks) closeMenu();
        });

        /* Close menu on resize to desktop */
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) closeMenu();
        });
    }

    /* ── Active Nav Link ── */
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(item => {
        if (item.getAttribute('href') === currentPath) {
            item.classList.add('active');
        }
    });
});

