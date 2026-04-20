// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Initialization & Entrance Animations
const initAnimations = () => {
    const tl = gsap.timeline();

    tl.from('.logo', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    })
    .from('nav ul li', {
        y: -100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power4.out'
    }, '-=0.5')
    .from('#hero-badge', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.3')
    .from('.hero h1', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    }, '-=0.5')
    .from('.hero p', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.7')
    .from('.hero-btns', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8');

    // Section Reveal Animations
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const title = section.querySelector('.section-title');
        const cards = section.querySelectorAll('.glass-card');

        if (title) {
            gsap.from(title, {
                scrollTrigger: {
                    trigger: title,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                },
                x: -50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });
        }

        if (cards.length > 0) {
            gsap.from(cards, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out'
            });
        }
    });

    // Refresh ScrollTrigger to ensure correct placement
    ScrollTrigger.refresh();
};

// Start logic
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initAnimations();
} else {
    window.addEventListener('DOMContentLoaded', initAnimations);
}

// Fallback: Ensure everything is visible after 3 seconds in case GSAP fails
setTimeout(() => {
    gsap.set('.glass-card, .section-title, .hero-content', { opacity: 1, y: 0, x: 0 });
}, 3000);

// Hover Effect for Project Cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const img = card.querySelector('.project-img');
        if (img) gsap.to(img, { scale: 1.05, duration: 0.6, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        const img = card.querySelector('.project-img');
        if (img) gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' });
    });
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
