const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menuButton?.setAttribute('aria-expanded', 'false');
    navigation?.classList.remove('is-open');
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const contactForm = document.querySelector('[data-contact-form]');
const formStatus = document.querySelector('[data-form-status]');

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = 'Please complete all three fields so the message is ready to send.';
    formStatus.className = 'form-status error';
    return;
  }

  const data = new FormData(contactForm);
  const message = [
    `Portfolio enquiry from ${data.get('name')}`,
    `Reply to: ${data.get('email')}`,
    '',
    data.get('message')
  ].join('\n');

  try {
    await navigator.clipboard.writeText(message);
    formStatus.textContent = 'Copied! Paste these details into LinkedIn, email, or your preferred contact channel.';
    formStatus.className = 'form-status success';
  } catch {
    formStatus.textContent = 'Your browser blocked copying. Select your message above and copy it manually.';
    formStatus.className = 'form-status error';
  }
});
