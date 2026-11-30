(function () {
  'use strict';

  const storageKey = 'haptiride-text-size';
  const minimumSize = 90;
  const maximumSize = 200;
  const defaultSize = 100;
  const controls = document.querySelectorAll('[data-text-size]');
  let textSize = defaultSize;

  try {
    const savedSize = Number(localStorage.getItem(storageKey));
    if (Number.isFinite(savedSize) && savedSize >= minimumSize && savedSize <= maximumSize) {
      textSize = savedSize;
    }
  } catch (error) {
    // The controls still work when browser storage is unavailable.
  }

  function applyTextSize(size) {
    textSize = Math.max(minimumSize, Math.min(maximumSize, size));
    document.documentElement.style.setProperty('--text-scale', textSize + '%');
    controls.forEach(function (button) {
      const action = button.dataset.textSize;
      button.disabled = (action === 'decrease' && textSize === minimumSize)
        || (action === 'increase' && textSize === maximumSize)
        || (action === 'reset' && textSize === defaultSize);
      button.setAttribute('aria-pressed', String(action === 'reset' && textSize === defaultSize));
    });

    try {
      localStorage.setItem(storageKey, String(textSize));
    } catch (error) {
      // Keep the selected size for this page view.
    }
  }

  controls.forEach(function (button) {
    button.addEventListener('click', function () {
      if (button.dataset.textSize === 'decrease') applyTextSize(textSize - 10);
      if (button.dataset.textSize === 'increase') applyTextSize(textSize + 10);
      if (button.dataset.textSize === 'reset') applyTextSize(defaultSize);
    });
  });

  applyTextSize(textSize);
})();
