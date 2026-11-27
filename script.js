const progress = document.querySelector('.page-progress');
const revealItems = document.querySelectorAll('.reveal');
const nav = document.querySelector('.nav');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.nav-links a');
const stage = document.querySelector('.hero-stage');
const profile = document.querySelector('.profile-frame');
const cursorDot = document.querySelector('.cursor-dot');

function updateProgress() {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.14 });

revealItems.forEach(item => observer.observe(item));
updateProgress();
window.addEventListener('scroll', updateProgress, { passive: true });

menuToggle.addEventListener('click', () => {
    const open = !nav.classList.contains('menu-open');
    nav.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
}));

if (stage && window.matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', event => {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        profile.style.transform = `rotate(${3 + x * 6}deg) translate3d(${x * 14}px, ${y * 14}px, 0)`;
        cursorDot.style.transform = `translate3d(${x * 35}px, ${y * 35}px, 0)`;
    });
    stage.addEventListener('pointerleave', () => {
        profile.style.transform = 'rotate(3deg)';
        cursorDot.style.transform = 'translate3d(0, 0, 0)';
    });
}
