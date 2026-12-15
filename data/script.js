const navbar = document.getElementById('navbar');
const scrollThreshold = 50;

function updateNavbar() {
  if (!navbar) return;
  navbar.classList.toggle('is-scrolled', window.scrollY > scrollThreshold);
}

window.addEventListener('scroll', updateNavbar, { passive: true });
window.addEventListener('DOMContentLoaded', updateNavbar);