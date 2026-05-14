// =========================
// ELEMENTOS
// =========================

const body =
  document.body;

const themeButton =
  document.getElementById(
    'themeButton'
  );

const userNameInput =
  document.getElementById(
    'userName'
  );

const procedureSelect =
  document.getElementById(
    'procedureSelect'
  );

const message =
  document.getElementById(
    'message'
  );

// =========================
// TEMA
// =========================

function applyTheme(theme) {

  if (theme === 'dark') {

    body.classList.add(
      'dark-mode'
    );

    themeButton.innerHTML =
      '☀️';

  } else {

    body.classList.remove(
      'dark-mode'
    );

    themeButton.innerHTML =
      '🌙';
  }
}

// CARREGAR TEMA

const savedTheme =
  localStorage.getItem(
    'theme'
  ) || 'light';

applyTheme(savedTheme);

// ALTERAR TEMA

themeButton.addEventListener(
  'click',
  () => {

    const isDark =
      body.classList.contains(
        'dark-mode'
      );

    const newTheme =
      isDark
        ? 'light'
        : 'dark';

    localStorage.setItem(
      'theme',
      newTheme
    );

    applyTheme(newTheme);
  }
);

// =========================
// MENSAGEM
// =========================

function showMessage(text) {

  message.innerHTML = text;

  setTimeout(() => {

    message.innerHTML = '';

  }, 2500);
}

// =========================
// COPIAR NOME
// =========================

function copyName() {

  const userName =
    userNameInput.value.trim();

  if (userName === '') {

    showMessage(
      'Digite um nome primeiro.'
    );

    return;
  }

  navigator.clipboard.writeText(
    userName
  );

  showMessage(
    'Nome copiado com sucesso.'
  );
}

// =========================
// ENTRAR
// =========================

function enterSystem() {

  const userName =
    userNameInput.value.trim();

  const procedure =
    procedureSelect.value;

  if (
    userName === '' ||
    procedure === ''
  ) {

    showMessage(
      'Preencha nome e procedimento.'
    );

    return;
  }

  // SALVAR NOME

  localStorage.setItem(
    'userName',
    userName
  );

  // ABRIR PÁGINA

  window.location.href =
    procedure;
}

// =========================
// ENTER NO INPUT
// =========================

userNameInput.addEventListener(
  'keydown',
  (event) => {

    if (event.key === 'Enter') {

      enterSystem();
    }
  }
);
