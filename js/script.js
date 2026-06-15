/* ── script.js ── */

// ── Dark Mode Toggle ──────────────────────────────────────────────
function initDarkMode() {
  const btn = document.getElementById('btn-dark');
  if (!btn) return;

  const saved = localStorage.getItem('darkMode');
  if (saved === 'true') {
    document.body.classList.add('dark');
    btn.textContent = '☀️';
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('darkMode', isDark);
    btn.textContent = isDark ? '☀️' : '🌙';
  });
}

// ── Font Size (Acessibilidade) ────────────────────────────────────
function initFontSize() {
  const btnPlus  = document.getElementById('btn-font-plus');
  const btnMinus = document.getElementById('btn-font-minus');
  if (!btnPlus || !btnMinus) return;

  let size = parseFloat(localStorage.getItem('fontSize') || '1');
  applyFontSize(size);

  btnPlus.addEventListener('click', () => {
    if (size < 1.4) { size = Math.round((size + 0.1) * 10) / 10; applyFontSize(size); }
  });

  btnMinus.addEventListener('click', () => {
    if (size > 0.8) { size = Math.round((size - 0.1) * 10) / 10; applyFontSize(size); }
  });

  function applyFontSize(s) {
    document.documentElement.style.setProperty('--fs-base', s + 'rem');
    document.documentElement.style.fontSize = s + 'rem';
    localStorage.setItem('fontSize', s);
  }
}

// ── Form Validation ───────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Nome
    const name = document.getElementById('name');
    const nameErr = document.getElementById('name-error');
    if (!name.value.trim() || name.value.trim().length < 2) {
      showError(name, nameErr, 'Por favor, informe seu nome completo.');
      valid = false;
    } else { clearError(name, nameErr); }

    // Email
    const email = document.getElementById('email');
    const emailErr = document.getElementById('email-error');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value.trim())) {
      showError(email, emailErr, 'Informe um e-mail válido.');
      valid = false;
    } else { clearError(email, emailErr); }

    // Assunto
    const subject = document.getElementById('subject');
    const subjectErr = document.getElementById('subject-error');
    if (!subject.value) {
      showError(subject, subjectErr, 'Selecione um assunto.');
      valid = false;
    } else { clearError(subject, subjectErr); }

    // Mensagem
    const msg = document.getElementById('message');
    const msgErr = document.getElementById('message-error');
    if (!msg.value.trim() || msg.value.trim().length < 10) {
      showError(msg, msgErr, 'A mensagem deve ter pelo menos 10 caracteres.');
      valid = false;
    } else { clearError(msg, msgErr); }

    if (valid) {
      document.getElementById('success-msg').style.display = 'block';
      form.reset();
    }
  });

  function showError(field, el, msg) {
    field.style.borderColor = '#e07070';
    el.textContent = msg;
    el.classList.add('show');
  }

  function clearError(field, el) {
    field.style.borderColor = '';
    el.classList.remove('show');
  }
}

// ── Active nav link ───────────────────────────────────────────────
function initActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initFontSize();
  initContactForm();
  initActiveNav();
});