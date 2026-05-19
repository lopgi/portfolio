// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Navbar scroll state
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Reveal-on-scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Photo protection: block right-click, drag, and common save shortcuts on photo area
const photoFrame = document.querySelector('.photo-frame');
if (photoFrame) {
  photoFrame.addEventListener('contextmenu', (e) => e.preventDefault());
  photoFrame.addEventListener('dragstart', (e) => e.preventDefault());
  photoFrame.addEventListener('selectstart', (e) => e.preventDefault());
  photoFrame.querySelectorAll('img').forEach((img) => {
    img.addEventListener('mousedown', (e) => e.preventDefault());
  });
}
