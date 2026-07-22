document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Elements
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const mainHeader = document.querySelector('.main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // ==========================================================================
    // Mobile Menu Toggle
    // ==========================================================================
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Toggle menu icon
        const menuIcon = menuToggle.querySelector('i');
        if (isExpanded) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons(); // refresh icon
    });

    // Close Menu when nav link clicked on mobile
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const menuIcon = menuToggle.querySelector('i');
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            }
        });
    });

    // ==========================================================================
    // Scroll Behavior & Active States
    // ==========================================================================
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        
        // Sticky Header shadow state
        if (scrollPos > 50) {
            mainHeader.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            mainHeader.style.backgroundColor = 'rgba(252, 253, 254, 0.85)';
        } else {
            mainHeader.style.boxShadow = 'none';
            mainHeader.style.backgroundColor = 'rgba(252, 253, 254, 0.7)';
        }
        
        // Highlight current nav link on scroll
        const sections = document.querySelectorAll('section');
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // ==========================================================================
    // FAQ Accordion
    // ==========================================================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle active state
            if (!isActive) {
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // Back to Top Button
    // ==========================================================================
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================================================
    // Dynamic Scroll Reveal (Apple-style)
    // ==========================================================================
    const revealOnScroll = () => {
        const elementsToReveal = document.querySelectorAll(
            '.brand-card, .category-card, .accessory-card, .service-card, .why-card, .section-header, .faq-item, .contact-info-panel, .contact-form-panel'
        );
        
        elementsToReveal.forEach(el => {
            if (!el.classList.contains('reveal-init')) {
                el.classList.add('reveal-init');
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
                el.style.willChange = 'opacity, transform';
            }
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add delay offset for grids to cascade nicely
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    const delay = (index % 4) * 0.08; // staggered cascade delay
                    
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay * 1000);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px -40px 0px'
        });

        elementsToReveal.forEach(el => observer.observe(el));
    };

    // Initialize Scroll Reveal
    revealOnScroll();
});
