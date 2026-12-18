const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const preview = document.getElementById('preview');
let visibleImages = Array.from(images);
let currentIndex = 0;

// Show only images from the selected category.
function filterImages(category) {
  visibleImages = [];
  images.forEach(function(image) {
    if (category === 'all' || image.dataset.category === category) {
      image.style.display = 'block';
      visibleImages.push(image);
    } else {
      image.style.display = 'none';
    }
  });
}

// Open the clicked image in the lightbox.
images.forEach(function(image) {
  image.addEventListener('click', function() {
    currentIndex = visibleImages.indexOf(image);
    showImage();
    lightbox.style.display = 'flex';
  });
});

function showImage() {
  preview.src = visibleImages[currentIndex].src;
  preview.alt = visibleImages[currentIndex].alt;
}

// Move to the next or previous image.
function changeImage(direction) {
  currentIndex = (currentIndex + direction + visibleImages.length) % visibleImages.length;
  showImage();
}

function closeImage() {
  lightbox.style.display = 'none';
}

lightbox.addEventListener('click', function(event) {
  if (event.target === lightbox) closeImage();
});

document.addEventListener('keydown', function(event) {
  if (lightbox.style.display !== 'flex') return;
  if (event.key === 'Escape') closeImage();
  if (event.key === 'ArrowRight') changeImage(1);
  if (event.key === 'ArrowLeft') changeImage(-1);
});
