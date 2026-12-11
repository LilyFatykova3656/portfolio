
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Открытие и закрытие мобильного меню
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Фильтрация работ в галерее
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');
    const category = button.dataset.filter;

    document.querySelectorAll('.project').forEach(project => {
      project.classList.toggle(
        'hidden',
        category !== 'all' &&
        project.dataset.category !== category
      );
    });
  });
});

// Просмотр изображения в увеличенном виде
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');

document.querySelectorAll('.project-image').forEach(button => {
  button.addEventListener('click', () => {
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.querySelector('img').alt;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

// Закрытие увеличенного изображения
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}

lightbox.querySelector('.lightbox-close')
  .addEventListener('click', closeLightbox);

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
  }
});

// Проверка формы обратной связи
document.getElementById('contactForm')
  .addEventListener('submit', event => {
    event.preventDefault();

    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const hint = document.getElementById('formHint');

    if (!name || !email || !message) {
      hint.textContent = 'Пожалуйста, заполни все поля.';
      return;
    }

    if (
      !email.includes('@') ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      hint.textContent =
        'Проверь email: введи корректный адрес с символом @.';
      form.elements.email.focus();
      return;
    }

    const subject = encodeURIComponent(
      'Сообщение с сайта-портфолио от ' + name
    );

    const body = encodeURIComponent(
      'Имя: ' + name +
      '\nEmail: ' + email +
      '\n\nСообщение:\n' + message
    );

    hint.textContent =
      'Открываю почтовую программу. Если она не открылась, ' +
      'напиши напрямую на Konanhayumi3656@gmail.com.';

    window.location.href =
      'mailto:Konanhayumi3656@gmail.com?subject=' +
      subject + '&body=' + body;
  });

// Автоматическое отображение текущего года
document.getElementById('year').textContent =
  new Date().getFullYear();
