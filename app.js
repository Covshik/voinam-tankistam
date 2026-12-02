'use strict';

const photos = [
  {
    "id": 0,
    "group": "design",
    "label": "Проектирование монумента",
    "caption": "Объёмный эскиз монумента",
    "width": 4320,
    "height": 3240,
    "thumb": "assets/photo-00-thumb.webp",
    "src": "assets/photo-00-large.webp"
  },
  {
    "id": 2,
    "group": "design",
    "label": "Проектирование монумента",
    "caption": "Эскиз силуэтов танков трёх поколений",
    "width": 750,
    "height": 541,
    "thumb": "assets/photo-02-thumb.webp",
    "src": "assets/photo-02-large.webp"
  },
  {
    "id": 3,
    "group": "design",
    "label": "Проектирование монумента",
    "caption": "Визуализация монумента на площади",
    "width": 1280,
    "height": 960,
    "thumb": "assets/photo-03-thumb.webp",
    "src": "assets/photo-03-large.webp"
  },
  {
    "id": 4,
    "group": "design",
    "label": "Проектирование монумента",
    "caption": "Генеральный план размещения монумента",
    "width": 869,
    "height": 681,
    "thumb": "assets/photo-04-thumb.webp",
    "src": "assets/photo-04-large.webp"
  },
  {
    "id": 6,
    "group": "workshop",
    "label": "Изготовление монумента",
    "caption": "Сборка звезды в мастерской",
    "width": 1836,
    "height": 3264,
    "thumb": "assets/photo-06-thumb.webp",
    "src": "assets/photo-06-large.webp"
  },
  {
    "id": 9,
    "group": "workshop",
    "label": "Изготовление монумента",
    "caption": "Надпись и силуэты танков на заготовке монумента",
    "width": 3264,
    "height": 1836,
    "thumb": "assets/photo-09-thumb.webp",
    "src": "assets/photo-09-large.webp"
  },
  {
    "id": 11,
    "group": "workshop",
    "label": "Изготовление монумента",
    "caption": "Каркас звезды в процессе изготовления",
    "width": 3240,
    "height": 4320,
    "thumb": "assets/photo-11-thumb.webp",
    "src": "assets/photo-11-large.webp"
  },
  {
    "id": 12,
    "group": "workshop",
    "label": "Изготовление монумента",
    "caption": "Силуэты танков в мастерской",
    "width": 4320,
    "height": 3240,
    "thumb": "assets/photo-12-thumb.webp",
    "src": "assets/photo-12-large.webp"
  },
  {
    "id": 15,
    "group": "workshop",
    "label": "Изготовление монумента",
    "caption": "Изготовление элементов танковых силуэтов",
    "width": 4320,
    "height": 3240,
    "thumb": "assets/photo-15-thumb.webp",
    "src": "assets/photo-15-large.webp"
  },
  {
    "id": 16,
    "group": "monument",
    "label": "Монумент и памятные встречи",
    "caption": "Монумент «Воинам-танкистам»",
    "width": 8466,
    "height": 6229,
    "thumb": "assets/photo-16-thumb.webp",
    "src": "assets/photo-16-large.webp"
  },
  {
    "id": 17,
    "group": "monument",
    "label": "Монумент и памятные встречи",
    "caption": "Общая фотография у монумента",
    "width": 2596,
    "height": 1898,
    "thumb": "assets/photo-17-thumb.webp",
    "src": "assets/photo-17-large.webp"
  },
  {
    "id": 18,
    "group": "monument",
    "label": "Монумент и памятные встречи",
    "caption": "Церемония у монумента",
    "width": 2252,
    "height": 1399,
    "thumb": "assets/photo-18-thumb.webp",
    "src": "assets/photo-18-large.webp"
  },
  {
    "id": 23,
    "group": "monument",
    "label": "Монумент и памятные встречи",
    "caption": "Участники памятной встречи с цветами",
    "width": 1024,
    "height": 679,
    "thumb": "assets/photo-23-thumb.webp",
    "src": "assets/photo-23-large.webp"
  },
  {
    "id": 25,
    "group": "monument",
    "label": "Монумент и памятные встречи",
    "caption": "Почётный караул у монумента",
    "width": 1024,
    "height": 679,
    "thumb": "assets/photo-25-thumb.webp",
    "src": "assets/photo-25-large.webp"
  },
  {
    "id": 27,
    "group": "monument",
    "label": "Монумент и памятные встречи",
    "caption": "Три поколения танков в композиции монумента",
    "width": 959,
    "height": 720,
    "thumb": "assets/photo-27-thumb.webp",
    "src": "assets/photo-27-large.webp"
  },
  {
    "id": 31,
    "group": "candle-workshop",
    "label": "Изготовление Свечи Памяти",
    "caption": "Рельефная эмблема на Свече Памяти",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-31-thumb.webp",
    "src": "assets/photo-31-large.webp"
  },
  {
    "id": 34,
    "group": "candle-workshop",
    "label": "Изготовление Свечи Памяти",
    "caption": "Сборка Свечи Памяти в мастерской",
    "width": 867,
    "height": 1156,
    "thumb": "assets/photo-34-thumb.webp",
    "src": "assets/photo-34-large.webp"
  },
  {
    "id": 37,
    "group": "candle-workshop",
    "label": "Изготовление Свечи Памяти",
    "caption": "Каркас будущей Свечи Памяти",
    "width": 867,
    "height": 1156,
    "thumb": "assets/photo-37-thumb.webp",
    "src": "assets/photo-37-large.webp"
  },
  {
    "id": 43,
    "group": "candle-workshop",
    "label": "Изготовление Свечи Памяти",
    "caption": "Собранная Свеча Памяти",
    "width": 867,
    "height": 1156,
    "thumb": "assets/photo-43-thumb.webp",
    "src": "assets/photo-43-large.webp"
  },
  {
    "id": 45,
    "group": "candle-workshop",
    "label": "Изготовление Свечи Памяти",
    "caption": "Рельефный элемент Свечи Памяти",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-45-thumb.webp",
    "src": "assets/photo-45-large.webp"
  },
  {
    "id": 49,
    "group": "installation",
    "label": "Монтаж Свечи Памяти",
    "caption": "Подъём Свечи Памяти краном",
    "width": 867,
    "height": 1156,
    "thumb": "assets/photo-49-thumb.webp",
    "src": "assets/photo-49-large.webp"
  },
  {
    "id": 51,
    "group": "installation",
    "label": "Монтаж Свечи Памяти",
    "caption": "Свеча Памяти во время монтажных работ",
    "width": 867,
    "height": 1156,
    "thumb": "assets/photo-51-thumb.webp",
    "src": "assets/photo-51-large.webp"
  },
  {
    "id": 52,
    "group": "installation",
    "label": "Монтаж Свечи Памяти",
    "caption": "Погрузка Свечи Памяти",
    "width": 867,
    "height": 1156,
    "thumb": "assets/photo-52-thumb.webp",
    "src": "assets/photo-52-large.webp"
  },
  {
    "id": 53,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Цветы у основания монумента",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-53-thumb.webp",
    "src": "assets/photo-53-large.webp"
  },
  {
    "id": 54,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Участники церемонии 2026 года",
    "width": 1920,
    "height": 1440,
    "thumb": "assets/photo-54-thumb.webp",
    "src": "assets/photo-54-large.webp"
  },
  {
    "id": 55,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Монумент и Свеча Памяти",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-55-thumb.webp",
    "src": "assets/photo-55-large.webp"
  },
  {
    "id": 58,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Свеча Памяти крупным планом",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-58-thumb.webp",
    "src": "assets/photo-58-large.webp"
  },
  {
    "id": 62,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Участники церемонии со знамёнами",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-62-thumb.webp",
    "src": "assets/photo-62-large.webp"
  },
  {
    "id": 64,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Юные участники памятной встречи",
    "width": 1920,
    "height": 1440,
    "thumb": "assets/photo-64-thumb.webp",
    "src": "assets/photo-64-large.webp"
  },
  {
    "id": 67,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Общий вид монумента в 2026 году",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-67-thumb.webp",
    "src": "assets/photo-67-large.webp"
  },
  {
    "id": 70,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Вручение награды на церемонии",
    "width": 1440,
    "height": 1920,
    "thumb": "assets/photo-70-thumb.webp",
    "src": "assets/photo-70-large.webp"
  },
  {
    "id": 71,
    "group": "ceremony",
    "label": "Свеча Памяти и церемония 2026 года",
    "caption": "Обновлённый монумент со Свечой Памяти",
    "width": 1024,
    "height": 768,
    "thumb": "assets/photo-71-thumb.webp",
    "src": "assets/photo-71-large.webp"
  },
  {
    "id": 72,
    "group": "memorial",
    "label": "Проект мемориала",
    "caption": "Макет будущего мемориала",
    "width": 1440,
    "height": 1263,
    "thumb": "assets/photo-72-thumb.webp",
    "src": "assets/photo-72-large.webp"
  },
  {
    "id": 73,
    "group": "memorial",
    "label": "Проект мемориала",
    "caption": "Эскиз расположения стены и плиты, вид сверху",
    "width": 839,
    "height": 392,
    "thumb": "assets/photo-73-thumb.webp",
    "src": "assets/photo-73-large.webp"
  },
  {
    "id": 74,
    "group": "memorial",
    "label": "Проект мемориала",
    "caption": "Общий вид проекта мемориала",
    "width": 1004,
    "height": 656,
    "thumb": "assets/photo-74-thumb.webp",
    "src": "assets/photo-74-large.webp"
  },
  {
    "id": 75,
    "group": "memorial",
    "label": "Проект мемориала",
    "caption": "Боковой вид проекта мемориала",
    "width": 499,
    "height": 508,
    "thumb": "assets/photo-75-thumb.webp",
    "src": "assets/photo-75-large.webp"
  },
  {
    "id": 76,
    "group": "memorial",
    "label": "Проект мемориала",
    "caption": "Фронтальный вид проекта мемориала",
    "width": 888,
    "height": 528,
    "thumb": "assets/photo-76-thumb.webp",
    "src": "assets/photo-76-large.webp"
  }
];
const featuredIds = [0, 9, 16, 18, 43, 51, 71, 58, 72];
const featured = featuredIds.map(id => photos.find(photo => photo.id === id));
const orderedPhotos = [...featured, ...photos.filter(photo => !featuredIds.includes(photo.id))];
const gallery = document.getElementById('gallery');
const status = document.getElementById('gallery-status');
const moreButton = document.getElementById('load-more');
const dialog = document.getElementById('photo-dialog');
const viewerImage = document.getElementById('viewer-photo');
const viewerCaption = document.getElementById('photo-caption');
const viewerCount = document.getElementById('photo-count');
const filters = [...document.querySelectorAll('[data-filter]')];
let selectedGroup = 'all';
let shownCount = 9;
let filteredPhotos = orderedPhotos;
let currentIndex = 0;
let openingButton = null;

function createPhotoCard(photo) {
  const figure = document.createElement('figure');
  figure.className = photo.group === 'memorial' ? 'photo-card photo-card--memorial' : 'photo-card';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-button';
  button.dataset.photoId = photo.id;
  button.setAttribute('aria-label', 'Открыть фотографию. ' + photo.caption);
  const image = document.createElement('img');
  image.src = photo.thumb;
  image.alt = photo.caption;
  image.width = photo.width;
  image.height = photo.height;
  image.loading = 'lazy';
  image.decoding = 'async';
  button.append(image);
  button.addEventListener('click', () => {
    openingButton = button;
    currentIndex = filteredPhotos.findIndex(item => item.id === photo.id);
    showPhoto();
    dialog.showModal();
    document.body.classList.add('viewer-open');
  });
  const caption = document.createElement('figcaption');
  caption.textContent = photo.caption;
  figure.append(button, caption);
  return figure;
}

function renderGallery() {
  filteredPhotos = selectedGroup === 'all' ? orderedPhotos : photos.filter(photo => photo.group === selectedGroup);
  const visible = filteredPhotos.slice(0, shownCount);
  gallery.replaceChildren(...visible.map(createPhotoCard));
  status.textContent = 'Показано ' + visible.length + ' из ' + filteredPhotos.length + ' фотографий';
  moreButton.hidden = visible.length >= filteredPhotos.length;
}

function selectGroup(group) {
  selectedGroup = group;
  shownCount = group === 'all' ? 9 : photos.length;
  filters.forEach(button => {
    const active = button.dataset.filter === group;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderGallery();
}

function showPhoto() {
  const photo = filteredPhotos[currentIndex];
  viewerImage.src = photo.src;
  viewerImage.alt = photo.caption;
  viewerCaption.textContent = photo.caption;
  viewerCount.textContent = (currentIndex + 1) + ' / ' + filteredPhotos.length;
}

function movePhoto(step) {
  currentIndex = (currentIndex + step + filteredPhotos.length) % filteredPhotos.length;
  showPhoto();
}

filters.forEach(button => button.addEventListener('click', () => selectGroup(button.dataset.filter)));
document.querySelectorAll('[data-select-group]').forEach(link => {
  link.addEventListener('click', () => selectGroup(link.dataset.selectGroup));
});
moreButton.addEventListener('click', () => {
  const firstNewId = filteredPhotos[shownCount]?.id;
  shownCount += 9;
  renderGallery();
  const firstNew = gallery.querySelector('[data-photo-id="' + firstNewId + '"]');
  if (firstNew) firstNew.focus({ preventScroll: true });
});
document.getElementById('close-viewer').addEventListener('click', () => dialog.close());
document.getElementById('previous-photo').addEventListener('click', () => movePhoto(-1));
document.getElementById('next-photo').addEventListener('click', () => movePhoto(1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); movePhoto(-1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); movePhoto(1); }
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('viewer-open');
  if (openingButton?.isConnected) openingButton.focus({ preventScroll: true });
});

renderGallery();
