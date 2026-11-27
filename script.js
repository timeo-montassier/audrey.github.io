document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
      navigation.classList.toggle('open', !isOpen);
    });
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  document.querySelectorAll('[data-before-after]').forEach((stage) => {
    const range = stage.querySelector('.ba-range');
    if (!range) return;

    const updatePosition = () => {
      stage.style.setProperty('--position', `${range.value}%`);
    };
    range.addEventListener('input', updatePosition);
    updatePosition();
  });

  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const note = form.querySelector('[data-form-note]');
      if (note) {
        note.textContent = 'Merci ! Votre formulaire est bien rempli. Pour recevoir les demandes, le site doit encore être relié à une adresse ou à un service de formulaire.';
        note.classList.add('form-note-success');
      }
    });
  }
});
