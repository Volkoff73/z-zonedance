document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Открыть меню навигации');
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Закрыть меню навигации');
        mobileMenu.hidden = false;
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Фильтрация направлений
  const filterButtons = document.querySelectorAll('.filter-btn');
  const directionCards = document.querySelectorAll('.direction-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      directionCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.hidden = !shouldShow;
      });
    });
  });

  // Автоподстановка направления из карточки в форму
  const bookingSection = document.getElementById('booking');
  const directionSelect = document.getElementById('booking-direction');
  const bookingName = document.getElementById('booking-name');
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');

  document.querySelectorAll('.btn-select-dir').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-direction');
      if (directionSelect && chosen) {
        directionSelect.value = chosen;
      }

      if (bookingForm && bookingSuccess && bookingForm.hidden) {
        bookingSuccess.hidden = true;
        bookingForm.hidden = false;
      }

      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (bookingName) {
        bookingName.focus({ preventScroll: true });
      }
    });
  });

  // Валидация и отправка формы записи
  const bookingPhone = document.getElementById('booking-phone');
  const errorName = document.getElementById('error-name');
  const errorPhone = document.getElementById('error-phone');
  const successText = document.getElementById('booking-success-text');
  const bookingReset = document.getElementById('booking-reset');

  if (bookingForm && bookingName && bookingPhone && errorName && errorPhone && bookingSuccess && successText) {
    const clearErrors = () => {
      errorName.textContent = '';
      errorPhone.textContent = '';
      bookingName.classList.remove('is-invalid');
      bookingPhone.classList.remove('is-invalid');
    };

    bookingName.addEventListener('input', () => {
      if (bookingName.value.trim().length >= 2) {
        errorName.textContent = '';
        bookingName.classList.remove('is-invalid');
      }
    });

    bookingPhone.addEventListener('input', () => {
      const digits = bookingPhone.value.replace(/\D/g, '');
      if (digits.length >= 10) {
        errorPhone.textContent = '';
        bookingPhone.classList.remove('is-invalid');
      }
    });

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const nameValue = bookingName.value.trim();
      const phoneDigits = bookingPhone.value.replace(/\D/g, '');
      let hasError = false;

      if (nameValue.length < 2) {
        errorName.textContent = 'Укажите ваше имя (минимум 2 символа).';
        bookingName.classList.add('is-invalid');
        hasError = true;
      }

      if (phoneDigits.length < 10) {
        errorPhone.textContent = 'Введите корректный номер телефона (от 10 цифр).';
        bookingPhone.classList.add('is-invalid');
        hasError = true;
      }

      if (hasError) {
        if (nameValue.length < 2) {
          bookingName.focus();
        } else {
          bookingPhone.focus();
        }
        return;
      }

      const selectedDirection = directionSelect ? directionSelect.value : 'выбранному направлению';
      successText.textContent = `Заявка принята! Мы свяжемся с вами по указанному номеру, чтобы подтвердить ближайшее расписание по направлению «${selectedDirection}».`;

      bookingForm.hidden = true;
      bookingSuccess.hidden = false;
    });

    if (bookingReset) {
      bookingReset.addEventListener('click', () => {
        bookingForm.reset();
        clearErrors();
        bookingSuccess.hidden = true;
        bookingForm.hidden = false;
        bookingName.focus();
      });
    }
  }
});
