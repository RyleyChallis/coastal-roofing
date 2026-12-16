const navbar = document.getElementById('navbar');
const scrollThreshold = 50;

function updateNavbar() {
  if (!navbar) return;
  navbar.classList.toggle('is-scrolled', window.scrollY > scrollThreshold);
}

window.addEventListener('scroll', updateNavbar, { passive: true });
window.addEventListener('DOMContentLoaded', updateNavbar);

const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('open-btn');
const sidebarLinks = sidebar.querySelectorAll('.sidebar-links a');

function openSidebar() {
  sidebar.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
  sidebar.classList.remove('is-open');
  document.body.style.overflow = '';
  if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.contains('is-open');
    isOpen ? closeSidebar() : openSidebar();
  });
}

sidebarLinks.forEach((link) => {
  link.addEventListener('click', closeSidebar);
});

document.addEventListener('click', (e) => {
  if (
    sidebar.classList.contains('is-open') &&
    !sidebar.contains(e.target) &&
    (!menuToggle || !menuToggle.contains(e.target))
  ) {
    closeSidebar();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
    closeSidebar();
  }
});

const contactForm = document.getElementById('contact-form');
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwelk0UWZmMhg8sV1eDkKOI0PeLPYPPeJsLNu9VChMce5kVj15nFDUcgpNcoZX5SW7d/exec';

if (contactForm) {
  const submitBtn = contactForm.querySelector('button[type="submit"], input[type="submit"]');
  const statusEl = document.createElement('p');
  statusEl.className = 'form-status';
  statusEl.setAttribute('aria-live', 'polite');
  contactForm.appendChild(statusEl);

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const payload = {
      name: (formData.get('name') || '').toString().trim(),
      phone: (formData.get('phone') || '').toString().trim(),
      email: (formData.get('email') || '').toString().trim(),
      message: (formData.get('message') || '').toString().trim(),
      submittedAt: new Date().toISOString()
    };

    if (!payload.name || !payload.phone) {
      statusEl.textContent = 'Please enter your name and phone number.';
      return;
    }

    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    statusEl.textContent = '';

    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      statusEl.textContent = 'Thanks — your inquiry has been sent. We will be in touch shortly.';
      contactForm.reset();
    } catch (err) {
      statusEl.textContent = 'Something went wrong sending your message. Please call or email us directly.';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText || 'Submit Inquiry';
      }
    }
  });
}