'use strict';

const dialog = document.getElementById('photo-dialog');
const viewerImage = document.getElementById('viewer-photo');
const viewerCaption = document.getElementById('photo-caption');
const viewerCount = document.getElementById('photo-count');
let activeButtons = [];
let currentIndex = 0;
let openingButton = null;

function showPhoto() {
  const button = activeButtons[currentIndex];
  const thumbnail = button.querySelector('img');
  viewerImage.src = button.dataset.photoSrc;
  viewerImage.alt = thumbnail.alt;
  viewerCaption.textContent = thumbnail.alt;
  viewerCount.textContent = (currentIndex + 1) + ' / ' + activeButtons.length;
}

function movePhoto(step) {
  currentIndex = (currentIndex + step + activeButtons.length) % activeButtons.length;
  showPhoto();
}

function openPhotoSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  let disclosure = target.closest('details');
  while (disclosure) {
    disclosure.open = true;
    disclosure = disclosure.parentElement?.closest('details');
  }
}

document.querySelectorAll('[data-photo-src]').forEach(button => {
  button.addEventListener('click', () => {
    const category = button.closest('[data-photo-set]');
    activeButtons = [...category.querySelectorAll('[data-photo-src]')];
    currentIndex = activeButtons.indexOf(button);
    openingButton = button;
    showPhoto();
    dialog.showModal();
    document.body.classList.add('viewer-open');
  });
});

document.querySelectorAll('[data-open-photos]').forEach(link => {
  link.addEventListener('click', () => {
    openPhotoSection(link.getAttribute('href').slice(1));
  });
});

window.addEventListener('hashchange', () => {
  openPhotoSection(window.location.hash.slice(1));
});
openPhotoSection(window.location.hash.slice(1));

document.getElementById('close-viewer').addEventListener('click', () => dialog.close());
document.getElementById('previous-photo').addEventListener('click', () => movePhoto(-1));
document.getElementById('next-photo').addEventListener('click', () => movePhoto(1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    movePhoto(-1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    movePhoto(1);
  }
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('viewer-open');
  if (openingButton?.isConnected) openingButton.focus({ preventScroll: true });
});
