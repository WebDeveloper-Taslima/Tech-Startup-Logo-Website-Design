// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.style.display = expanded ? 'none' : 'flex';
  });
}

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Simple reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section, .card, .hero-copy, .service').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const setError = (id, msg) => {
      const field = document.getElementById(id);
      const error = field.parentElement.querySelector('.error');
      error.textContent = msg || '';
      if (msg) valid = false;
    };

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    setError('name', name.value.trim() ? '' : 'Please enter your name.');

    const emailVal = email.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    setError('email', emailOk ? '' : 'Please enter a valid email.');

    setError('message', message.value.trim() ? '' : 'Please enter a message.');

    if (valid) {
      // Demo submit - replace with real endpoint
      const payload = {
        name: name.value.trim(),
        email: emailVal,
        company: document.getElementById('company').value.trim(),
        message: message.value.trim(),
      };
      alert('Thanks! We\'ll be in touch.\n\n' + JSON.stringify(payload, null, 2));
      form.reset();
    }
  });
}
