// ============================
// Smooth Scroll to Sections
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// ============================
// Section Fade-in on Scroll
// ============================
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});

// ============================
// EcoLab Africa Full-Width Slider
// ============================
let currentSlideIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slides");
  const dots = document.querySelectorAll(".dot");

  function showSlide(n) {
    slides.forEach(slide => (slide.style.display = "none"));
    dots.forEach(dot => dot.classList.remove("active"));

    currentSlideIndex = (n + slides.length) % slides.length;
    slides[currentSlideIndex].style.display = "block";
    dots[currentSlideIndex].classList.add("active");
  }

  window.moveSlide = function (step) {
    showSlide(currentSlideIndex + step);
  };

  window.currentSlide = function (n) {
    showSlide(n);
  };

  // Initialize first slide
  if (slides.length > 0) showSlide(currentSlideIndex);

  // Auto slide every 7 seconds
  setInterval(() => {
    if (slides.length > 0) showSlide(currentSlideIndex + 1);
  }, 7000);
});

// ============================
// Responsive Navigation Toggle
// ============================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });
}
