// Scroll reveal logic
const reveals = document.querySelectorAll('.reveal');

const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Small delay for each element to create a staggered effect
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, observerOptions);

reveals.forEach(el => {
  observer.observe(el);
});