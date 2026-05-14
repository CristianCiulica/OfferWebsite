// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
	if (entry.isIntersecting) {
	  entry.target.classList.add('visible');
	}
  });
}, { threshold: 0.12 });
reveals.forEach((reveal) => observer.observe(reveal));

// Smooth active nav
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((section) => {
	if (window.scrollY >= section.offsetTop - 100) current = section.id;
  });
  navLinks.forEach((link) => {
	link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});

// Parallax for the hero visual
const heroVisual = document.querySelector('.hero-visual');
let isTicking = false;

const updateParallax = () => {
  if (!heroVisual) return;
  const shift = Math.min(window.scrollY * 0.08, 28);
  heroVisual.style.setProperty('--hero-parallax', `${shift}px`);
  isTicking = false;
};

window.addEventListener('scroll', () => {
  if (isTicking) return;
  isTicking = true;
  window.requestAnimationFrame(updateParallax);
});

updateParallax();

