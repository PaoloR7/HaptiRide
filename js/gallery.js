(function () {
  'use strict';

  const gallery = document.querySelector('#galeria .galeria');
  const galleryButtonSelector = 'button[data-galeria-imagen]';
  const galleryModal = document.getElementById('galeria-modal');
  const galleryModalImage = document.getElementById('galeria-modal-imagen');
  const galleryModalTitle = document.getElementById('galeria-modal-titulo');
  const galleryModalDescription = document.getElementById('galeria-modal-descripcion');
  const galleryCloseButton = document.getElementById('galeria-modal-cerrar');
  const pageHeader = document.querySelector('.encabezado');
  let galleryTrigger = null;

  if (!gallery || !galleryModal || !galleryModalImage || !galleryCloseButton) return;

  function openGalleryImage(button) {
    const thumbnail = button.querySelector('img');
    if (!thumbnail || galleryModal.open) return;

    galleryTrigger = button;
    galleryModalImage.src = thumbnail.currentSrc || thumbnail.src;
    galleryModalImage.alt = thumbnail.alt;
    galleryModalTitle.textContent = button.dataset.galeriaTitulo || thumbnail.alt;
    galleryModalDescription.textContent = button.dataset.galeriaDescripcion || '';
    galleryModal.showModal();
    document.body.classList.add('galeria-modal-abierto');
  }

  function keepFocusedImageVisible(button) {
    // Wait for the browser's own focus scroll before checking the sticky header.
    requestAnimationFrame(function () {
      if (document.activeElement !== button) return;
      const bounds = button.getBoundingClientRect();
      const headerBottom = pageHeader ? pageHeader.getBoundingClientRect().bottom : 0;
      const focusGap = 10;
      if (bounds.top < headerBottom + focusGap || bounds.bottom > window.innerHeight - focusGap) {
        window.scrollBy({ top: bounds.top - headerBottom - focusGap, behavior: 'instant' });
      }
    });
  }

  // La galería recibe los eventos de las miniaturas actuales y de las que se añadan.
  gallery.addEventListener('click', function (event) {
    const button = event.target.closest(galleryButtonSelector);
    if (button && gallery.contains(button)) openGalleryImage(button);
  });
  gallery.addEventListener('focusin', function (event) {
    if (event.target.matches(galleryButtonSelector)) keepFocusedImageVisible(event.target);
  });

  galleryCloseButton.addEventListener('click', function () { galleryModal.close(); });
  galleryModal.addEventListener('click', function (event) {
    if (event.target === galleryModal) galleryModal.close();
  });
  galleryCloseButton.addEventListener('keydown', function (event) {
    // The close button is the only control in the dialog.
    if (event.key === 'Tab') event.preventDefault();
  });

  galleryModal.addEventListener('close', function () {
    document.body.classList.remove('galeria-modal-abierto');
    galleryModalImage.removeAttribute('src');
    if (galleryTrigger === document.activeElement) {
      keepFocusedImageVisible(galleryTrigger);
    } else if (galleryTrigger) {
      galleryTrigger.focus({ preventScroll: true });
    }
    galleryTrigger = null;
  });
})();
