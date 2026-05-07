// TechHub Wellness - External JavaScript
// Provides slider, mobile navigation, filters, BMI calculator, FAQ accordion and form validation.

document.addEventListener('DOMContentLoaded', function () {
  setupMobileMenu();
  setupHeroSlider();
  setupClassFilters();
  setupFaqAccordion();
  setupBmiCalculator();
  setupPriceToggle();
  setupContactForm();
  setupBackToTop();
});

function setupMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

function setupHeroSlider() {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  const next = document.querySelector('[data-slider-next]');
  const prev = document.querySelector('[data-slider-prev]');
  if (!slides.length) return;

  let index = 0;
  let timer = null;

  function showSlide(newIndex) {
    index = (newIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }

  function startAutoPlay() {
    timer = setInterval(function () {
      showSlide(index + 1);
    }, 5500);
  }

  function resetAutoPlay() {
    clearInterval(timer);
    startAutoPlay();
  }

  if (next) {
    next.addEventListener('click', function () {
      showSlide(index + 1);
      resetAutoPlay();
    });
  }

  if (prev) {
    prev.addEventListener('click', function () {
      showSlide(index - 1);
      resetAutoPlay();
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      showSlide(i);
      resetAutoPlay();
    });
  });

  showSlide(0);
  startAutoPlay();
}

function setupClassFilters() {
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const rows = Array.from(document.querySelectorAll('[data-category]'));
  if (!buttons.length || !rows.length) return;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.filter;
      buttons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      rows.forEach(function (row) {
        const shouldShow = filter === 'all' || row.dataset.category === filter;
        row.style.display = shouldShow ? '' : 'none';
      });
    });
  });
}

function setupFaqAccordion() {
  const questions = Array.from(document.querySelectorAll('.faq-question'));
  questions.forEach(function (question) {
    question.addEventListener('click', function () {
      const item = question.closest('.faq-item');
      if (!item) return;
      item.classList.toggle('open');
      const expanded = item.classList.contains('open');
      question.setAttribute('aria-expanded', String(expanded));
    });
  });
}

function setupBmiCalculator() {
  const form = document.querySelector('#bmiForm');
  const result = document.querySelector('#bmiResult');
  if (!form || !result) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const height = Number(document.querySelector('#heightCm').value);
    const weight = Number(document.querySelector('#weightKg').value);

    if (!height || !weight || height <= 0 || weight <= 0) {
      result.textContent = 'Please enter valid height and weight values.';
      return;
    }

    const heightMeters = height / 100;
    const bmi = weight / (heightMeters * heightMeters);
    let category = 'healthy range';

    if (bmi < 18.5) category = 'below the healthy range';
    if (bmi >= 25 && bmi < 30) category = 'above the healthy range';
    if (bmi >= 30) category = 'in the obesity range';

    result.textContent = `Your estimated BMI is ${bmi.toFixed(1)}, which is ${category}. Use this only as a general guide and ask a qualified professional for personal advice.`;
  });
}

function setupPriceToggle() {
  const toggle = document.querySelector('#billingToggle');
  const prices = Array.from(document.querySelectorAll('[data-monthly][data-yearly]'));
  if (!toggle || !prices.length) return;

  function updatePrices() {
    const yearly = toggle.checked;
    prices.forEach(function (price) {
      price.textContent = yearly ? price.dataset.yearly : price.dataset.monthly;
    });
  }

  toggle.addEventListener('change', updatePrices);
  updatePrices();
}

function setupContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const fields = ['fullName', 'emailAddress', 'interest'];
    let valid = true;

    fields.forEach(function (fieldId) {
      const field = document.querySelector('#' + fieldId);
      const error = document.querySelector(`[data-error-for="${fieldId}"]`);
      if (!field || !error) return;

      if (!field.value.trim()) {
        error.textContent = 'This field is required.';
        valid = false;
      } else if (fieldId === 'emailAddress' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        error.textContent = 'Please enter a valid email address.';
        valid = false;
      } else {
        error.textContent = '';
      }
    });

    const success = document.querySelector('#formSuccess');
    if (valid && success) {
      success.classList.add('show');
      success.textContent = 'Thank you. Your enquiry has been recorded for review by the membership team.';
      form.reset();
    }
  });
}

function setupBackToTop() {
  const button = document.querySelector('.back-to-top');
  if (!button) return;

  window.addEventListener('scroll', function () {
    button.classList.toggle('show', window.scrollY > 380);
  });

  button.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
