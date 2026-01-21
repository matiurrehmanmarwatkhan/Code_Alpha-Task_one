  const images = document.querySelectorAll('.gallery img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  let current = 0;

  images.forEach((img, index) => {
    img.addEventListener('click', () => {
      lightbox.style.display = 'flex';
      lightboxImg.src = img.src;
      current = index;
    });
  });

  function closeLightbox() {
    lightbox.style.display = 'none';
  }

  function changeImage(direction) {
    current = (current + direction + images.length) % images.length;
    lightboxImg.src = images[current].src;
  }