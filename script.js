
// ==========================================
// MERRY CHRISTMAS - 11 FRIENDS
// COMPLETE FIXED SCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

// ==========================================
// PHOTOS + VIDEO
// ==========================================

const memories = [
  { file: 'IMG_20261224_210113_041.jpg', caption: 'One of those moments we will always remember.' },
  { file: 'IMG_20261224_205656_141.jpg', caption: 'The kind of day that turned into a good memory.' },
  { file: 'IMG_20261224_205714_494.jpg', caption: 'A little chaos, a lot of laughter.' },
  { file: 'IMG_20261224_205724_168.jpg', caption: 'Another moment made better because we were together.' },
  { file: 'IMG_20261224_205745_806.jpg', caption: 'Proof that the simplest moments can mean a lot.' },
  { file: 'IMG_20261224_205837_263.jpg', caption: 'The memories behind all our inside jokes.' },
  { file: 'IMG_20261224_205849_267.jpg', caption: 'A moment worth keeping.' },
  { file: 'IMG_20261224_205854_478.jpg', caption: 'More laughs for the memory folder.' },
  { file: 'IMG_20261224_210025_053.jpg', caption: 'The people make the moment.' },
  { file: 'IMG_20261224_210032_457.jpg', caption: 'Would do it all over again.' },
  { file: 'IMG_20261224_210101_594.jpg', caption: 'And many more memories to come.' },

  // VIDEO SLOT - Change the filename here if needed.
  {
    type: 'video',
    file: 'received_1867709577836122.mp4',
    caption: 'One more memory we will always keep.'
  }
];

// ==========================================
// 11 CHRISTMAS NOTES
// ==========================================

const notes = [
  'Thank you for bringing your own kind of happiness into this group. I hope this Christmas gives you the same warmth and joy you bring to the people around you. Keep being you. You deserve good things.',
  'Thank you for every laugh, every random conversation, and every little moment that made our days better. I hope you get time to rest, enjoy, and feel appreciated this Christmas. You matter more than you know.',
  'Even when things get busy or stressful, I am glad we get to share some of life’s moments together. Wishing you a Christmas filled with peace, good food, and genuine happiness. Keep smiling.',
  'Thank you for being part of the fun, the stories, and all the memories we keep making. I hope the coming days bring you opportunities, courage, and plenty of reasons to be proud of yourself.',
  'Behind all the jokes and playful chaos, I genuinely appreciate having you around. May your Christmas be full of love, comfort, and the little things that make you happy. You deserve it.',
  'Here is a reminder that you are appreciated. Thank you for the time, energy, and personality you bring to our group. I hope life becomes kinder to you and brings you closer to everything you are working for.',
  'Thank you for making ordinary moments feel less ordinary. I hope you enjoy this Christmas surrounded by people who care about you. Take care of yourself, keep going, and never forget how much you are valued.',
  'No matter how many deadlines, errors, or unexpected plot twists show up, I hope you never lose your reason to laugh. Wishing you a bright Christmas and a year ahead filled with good surprises.',
  'I hope you know that your presence adds something special to this group. Thank you for being part of our shared memories. May your holidays be restful, joyful, and full of love.',
  'Thank you for the support, the humor, and the memories we have collected along the way. I am wishing you confidence for your plans, strength for your challenges, and happiness in the little things.',
  'For all the moments we have shared and all the ones still waiting for us thank you. I hope this Christmas reminds you that you are cared for, appreciated, and never just another person in the room.'
];

// ==========================================
// SLIDESHOW
// ==========================================

const slides = [...document.querySelectorAll('.slide')];
const progressFill = document.getElementById('progressFill');
const slideCount = document.getElementById('slideCount');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const pauseBtn = document.getElementById('pause');
const replayBtn = document.getElementById('replay');

let currentSlide = 0;
let paused = false;
let slideTimer = null;

const SLIDE_DURATION = 9000;

function showSlide(index, resetTimer = true) {
  if (!slides.length) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide);
  });

  if (slideCount) {
    slideCount.textContent =
      `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }

  if (progressFill) {
    progressFill.style.width =
      `${((currentSlide + 1) / slides.length) * 100}%`;
  }

  if (resetTimer) startSlideshow();
}

function startSlideshow() {
  clearInterval(slideTimer);

  if (!paused && slides.length > 1) {
    slideTimer = setInterval(() => {
      showSlide(currentSlide + 1, false);
    }, SLIDE_DURATION);
  }
}

function setPaused(value) {
  paused = value;

  if (pauseBtn) {
    pauseBtn.textContent = paused ? '▶' : 'Ⅱ';
    pauseBtn.setAttribute(
      'aria-label',
      paused ? 'Play slideshow' : 'Pause slideshow'
    );
  }

  if (paused) {
    clearInterval(slideTimer);
  } else {
    startSlideshow();
  }
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
}

if (pauseBtn) {
  pauseBtn.addEventListener('click', () => setPaused(!paused));
}

if (replayBtn) {
  replayBtn.addEventListener('click', () => {
    setPaused(false);
    showSlide(0);
  });
}

// ==========================================
// GALLERY
// ==========================================

const galleryModal = document.getElementById('galleryModal');
const galleryPhoto = document.getElementById('galleryPhoto');
const galleryCaption = document.getElementById('galleryCaption');
const galleryCount = document.getElementById('galleryCount');
const galleryPause = document.getElementById('galleryPause');

let photoIndex = 0;
let galleryTimer = null;
let galleryPaused = false;
let activeGalleryVideo = null;

const PHOTO_DURATION = 3200;

function updateGalleryInfo(item) {
  if (galleryCaption) {
    galleryCaption.textContent = item.caption;
  }

  if (galleryCount) {
    galleryCount.textContent =
      `${String(photoIndex + 1).padStart(2, '0')} / ${String(memories.length).padStart(2, '0')}`;
  }
}

function showMissingFile(message, filename) {
  if (!galleryPhoto) return;

  galleryPhoto.innerHTML = `
    <div class="empty-photo">
      <span>📷</span>
      <b>${message}</b>
      <small>Check the file: ${filename}</small>
    </div>
  `;
}

function renderPhoto() {
  if (!galleryPhoto || !memories.length) return;

  clearTimeout(galleryTimer);

  const item = memories[photoIndex];

  // Stop and remove the previous video.
  if (activeGalleryVideo) {
    activeGalleryVideo.pause();
    activeGalleryVideo.removeAttribute('src');
    activeGalleryVideo.load();
    activeGalleryVideo = null;
  }

  galleryPhoto.innerHTML = '';

  galleryPhoto.style.display = 'flex';
  galleryPhoto.style.alignItems = 'center';
  galleryPhoto.style.justifyContent = 'center';
  galleryPhoto.style.overflow = 'hidden';

  updateGalleryInfo(item);

  // ========================================
  // VIDEO
  // ========================================

  if (item.type === 'video') {
    const video = document.createElement('video');

    activeGalleryVideo = video;

    video.controls = true;
    video.autoplay = !galleryPaused;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    video.style.width = '100%';
    video.style.height = '100%';
    video.style.maxWidth = '100%';
    video.style.maxHeight = '70vh';
    video.style.objectFit = 'contain';
    video.style.objectPosition = 'center';

    // Try the videos folder first, then common alternative locations.
    const videoPaths = [
      `videos/${item.file}`,
      item.file,
      `photos/${item.file}`
    ];

    let videoPathIndex = 0;

    video.addEventListener('error', () => {
      videoPathIndex++;

      if (videoPathIndex < videoPaths.length) {
        video.src = videoPaths[videoPathIndex];
        video.load();

        if (!galleryPaused) {
          video.play().catch(() => {});
        }
      } else {
        showMissingFile(
          'Video not found',
          item.file
        );
      }
    });

    video.addEventListener('ended', () => {
      if (activeGalleryVideo === video) {
        nextPhoto();
      }
    });

    galleryPhoto.appendChild(video);

    video.src = videoPaths[videoPathIndex];
    video.load();

    if (!galleryPaused) {
      video.play().catch(() => {
        // The user can press the video play button if autoplay is blocked.
      });
    }

    return;
  }

  // ========================================
  // PHOTO
  // ========================================

  const originalPath = item.file.replace(/\\/g, '/');

  const cleanPath = originalPath.replace(
    /^Merry_Christmas_11_Friends\//,
    ''
  );

  const fileName = originalPath.split('/').pop();

  const imagePaths = [
    originalPath,
    cleanPath,
    `photos/${fileName}`,
    `Merry_Christmas_11_Friends/${cleanPath}`
  ];

  const uniquePaths = [...new Set(imagePaths)];

  let imagePathIndex = 0;

  const img = document.createElement('img');

  img.alt = `Group memory ${photoIndex + 1}`;
  img.loading = 'eager';

  img.style.width = '100%';
  img.style.height = '100%';
  img.style.maxWidth = '100%';
  img.style.maxHeight = '70vh';
  img.style.objectFit = 'contain';
  img.style.objectPosition = 'center';

  img.onerror = () => {
    imagePathIndex++;

    if (imagePathIndex < uniquePaths.length) {
      img.src = uniquePaths[imagePathIndex];
    } else {
      showMissingFile('Photo not found', item.file);
    }
  };

  img.src = uniquePaths[imagePathIndex];

  galleryPhoto.appendChild(img);
}

// ==========================================
// GALLERY TIMER AND NAVIGATION
// ==========================================

function nextPhoto() {
  if (!memories.length) return;

  clearTimeout(galleryTimer);

  photoIndex = (photoIndex + 1) % memories.length;

  renderPhoto();
  startGallery();
}

function previousPhoto() {
  if (!memories.length) return;

  clearTimeout(galleryTimer);

  photoIndex = (photoIndex - 1 + memories.length) % memories.length;

  renderPhoto();
  startGallery();
}

function startGallery() {
  clearTimeout(galleryTimer);

  if (activeGalleryVideo) {
    if (galleryPaused) {
      activeGalleryVideo.pause();
    } else {
      activeGalleryVideo.play().catch(() => {});
    }

    return;
  }

  if (!galleryPaused && memories.length > 1) {
    galleryTimer = setTimeout(() => {
      nextPhoto();
    }, PHOTO_DURATION);
  }
}

function openGallery() {
  if (!galleryModal || !galleryPhoto) return;

  clearTimeout(galleryTimer);

  photoIndex = 0;
  galleryPaused = false;

  if (galleryPause) {
    galleryPause.textContent = 'Ⅱ Pause';
  }

  galleryModal.classList.add('show');
  galleryModal.setAttribute('aria-hidden', 'false');

  renderPhoto();
  startGallery();
}

function closeGallery() {
  if (galleryModal) {
    galleryModal.classList.remove('show');
    galleryModal.setAttribute('aria-hidden', 'true');
  }

  clearTimeout(galleryTimer);

  if (activeGalleryVideo) {
    activeGalleryVideo.pause();
    activeGalleryVideo.removeAttribute('src');
    activeGalleryVideo.load();
    activeGalleryVideo = null;
  }
}

const openGalleryBtn = document.getElementById('openGallery');

if (openGalleryBtn) {
  openGalleryBtn.addEventListener('click', openGallery);
}

const openMemoriesBtn = document.querySelector('.open-memories');

if (openMemoriesBtn) {
  openMemoriesBtn.addEventListener('click', () => {
    showSlide(1);
  });
}

const galleryNext = document.getElementById('galleryNext');

if (galleryNext) {
  galleryNext.addEventListener('click', nextPhoto);
}

const galleryPrev = document.getElementById('galleryPrev');

if (galleryPrev) {
  galleryPrev.addEventListener('click', previousPhoto);
}

if (galleryPause) {
  galleryPause.addEventListener('click', () => {
    galleryPaused = !galleryPaused;

    galleryPause.textContent =
      galleryPaused ? '▶ Play' : 'Ⅱ Pause';

    startGallery();
  });
}

// ==========================================
// CHRISTMAS NOTES
// ==========================================

const notesGrid = document.getElementById('notesGrid');
const noteModal = document.getElementById('noteModal');

if (notesGrid) {
  notesGrid.innerHTML = '';

  notes.forEach((message, index) => {
    const button = document.createElement('button');

    button.className = 'note-card';
    button.type = 'button';
    button.textContent = String(index + 1).padStart(2, '0');

    button.setAttribute(
      'aria-label',
      `Open Christmas note ${index + 1}`
    );

    button.addEventListener('click', () => {
      const noteTitle = document.getElementById('noteTitle');
      const noteText = document.getElementById('noteText');

      if (noteTitle) {
        noteTitle.textContent = 'A little note for you';
      }

      if (noteText) {
        noteText.textContent = message;
      }

      if (noteModal) {
        noteModal.classList.add('show');
        noteModal.setAttribute('aria-hidden', 'false');
      }
    });

    notesGrid.appendChild(button);
  });
}

// ==========================================
// CLOSE MODALS
// ==========================================

function closeModals() {
  closeGallery();

  if (noteModal) {
    noteModal.classList.remove('show');
    noteModal.setAttribute('aria-hidden', 'true');
  }
}

document.querySelectorAll('[data-close="gallery"]').forEach(element => {
  element.addEventListener('click', closeGallery);
});

document.querySelectorAll('[data-close="note"]').forEach(element => {
  element.addEventListener('click', () => {
    if (noteModal) {
      noteModal.classList.remove('show');
      noteModal.setAttribute('aria-hidden', 'true');
    }
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') showSlide(currentSlide + 1);
  if (event.key === 'ArrowLeft') showSlide(currentSlide - 1);
  if (event.key === 'Escape') closeModals();
});

// ==========================================
// START WEBSITE
// ==========================================


document.addEventListener('DOMContentLoaded', () => {

  const backgroundMusic = new Audio(
    'Ben&Ben - Saranggola Official Performance Video.mp3'
  );

  backgroundMusic.loop = true;
  backgroundMusic.volume = 0.4;

  const openButton = document.getElementById('openSurprise');
  const musicButton = document.getElementById('musicToggle');

  // Automatic music kapag pinindot ang Open Surprise
  if (openButton) {
    openButton.addEventListener('click', () => {
      backgroundMusic.play()
        .then(() => {
          if (musicButton) {
            musicButton.textContent = '⏸ Pause Music';
          }
        })
        .catch(error => {
          console.log('Music could not start:', error);
        });
    });
  }

  // Play / Pause button
  if (musicButton) {
    musicButton.addEventListener('click', () => {
      if (backgroundMusic.paused) {
        backgroundMusic.play()
          .then(() => {
            musicButton.textContent = '⏸ Pause Music';
          })
          .catch(error => console.log(error));
      } else {
        backgroundMusic.pause();
        musicButton.textContent = '▶ Play Music';
      }
    });
  }

});


});
