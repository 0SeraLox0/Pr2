// Основные элементы читалки
const layout = document.querySelector('.reader-layout');
const reader = document.querySelector('#reader');
const bookText = document.querySelector('#book-text');

// Элементы управления настройками
const fontFamilySelect = document.querySelector('#font-family');
const fontSizeInput = document.querySelector('#font-size');
const textColorInput = document.querySelector('#text-color');
const lineHeightInput = document.querySelector('#line-height');
const bgSwatches = document.querySelectorAll('.swatch');
const sidebarToggle = document.querySelector('#sidebar-toggle');

// Элементы формы входа и всплывающего окна
const userNameInput = document.querySelector('#user-name');
const userEmailInput = document.querySelector('#user-email');
const loginBtn = document.querySelector('#login-btn');
const popup = document.querySelector('#popup');
const popupTitle = document.querySelector('#popup-title');
const popupMessage = document.querySelector('#popup-message');
const popupCloseBtn = document.querySelector('#popup-close-btn');
const popupCloseX = document.querySelector('#popup-close-x');

// 1. Смена шрифта текста
fontFamilySelect.onchange = () => {
  bookText.style.fontFamily = fontFamilySelect.value;
};

// 2. Смена размера шрифта (обязательно добавляем 'px')
fontSizeInput.oninput = () => {
  const size = fontSizeInput.value;
  if (size) {
    bookText.style.fontSize = size + 'px';
  }
};

// 3. Смена цвета текста
textColorInput.oninput = () => {
  bookText.style.color = textColorInput.value;
};

// 4. Смена межстрочного интервала
lineHeightInput.oninput = () => {
  bookText.style.lineHeight = lineHeightInput.value;
};

// 5. Смена цвета фона читалки по клику на кружки
bgSwatches.forEach((swatch) => {
  swatch.onclick = () => {
    const bgColor = swatch.dataset.bg;
    const recommendedTextColor = swatch.dataset.text;

    reader.style.backgroundColor = bgColor;

    // Подстраиваем цвет текста для хорошей читаемости и синхронизируем палитру
    if (recommendedTextColor) {
      bookText.style.color = recommendedTextColor;
      textColorInput.value = recommendedTextColor;
    }

    bgSwatches.forEach((item) => item.classList.remove('active'));
    swatch.classList.add('active');
  };
});

// 6. Функция открытия / закрытия всплывающего окна для кнопки «Войти»
function togglePopup() {
  const isHidden = popup.hidden;

  if (isHidden) {
    const name = userNameInput.value.trim();
    const email = userEmailInput.value.trim();

    if (name) {
      popupTitle.textContent = `Добро пожаловать, ${name}!`;
      popupMessage.textContent = email
        ? `Настройки читалки привязаны к адресу ${email}.`
        : 'Ваши настройки читалки успешно сохранены.';
    } else if (email) {
      popupTitle.textContent = 'Вход выполнен!';
      popupMessage.textContent = `Настройки читалки привязаны к адресу ${email}.`;
    } else {
      popupTitle.textContent = 'Вход выполнен!';
      popupMessage.textContent = 'Ваши настройки читалки успешно сохранены.';
    }
  }

  popup.hidden = !isHidden;
}

loginBtn.onclick = togglePopup;
popupCloseBtn.onclick = togglePopup;
popupCloseX.onclick = togglePopup;

// Закрытие окна по клику на затемнённый фон
popup.onclick = (event) => {
  if (event.target === popup) {
    togglePopup();
  }
};

// Кнопка сворачивания/разворачивания боковой панели
sidebarToggle.onclick = () => {
  layout.classList.toggle('sidebar-collapsed');
};
