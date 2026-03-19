// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('text-white');
    link.classList.add('text-gray-400');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('text-white');
      link.classList.remove('text-gray-400');
    }
  });
});
