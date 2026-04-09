// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '15px 10%';
        nav.style.background = 'rgba(3, 7, 18, 0.95)';
    } else {
        nav.style.padding = '25px 10%';
        nav.style.background = 'rgba(3, 7, 18, 0.8)';
    }
});

// Reveal elements on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card').forEach(el => observer.observe(el));