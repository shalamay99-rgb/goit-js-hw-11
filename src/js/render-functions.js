import SimpleLightbox from 'simplelightbox';

import 'simplelightbox/dist/simple-lightbox.min.css';

import 'pure-css-loader/dist/css-loader.css';

const lightbox = new SimpleLightbox('.gallery a');
function createGallery(images) {
 const markup = images
  .map(
    image => `
      <li class="gallery-item">
        <a class="gallery-link" href="${image.largeImageURL}">
          <img
            class="gallery-image"
            src="${image.webformatURL}"
            alt="${image.tags}"
          />

          <div class="info">
            <p class="info-item">
              <b>Likes</b>
              ${image.likes}
            </p>
            <p class="info-item">
              <b>Views</b>
              ${image.views}
            </p>
            <p class="info-item">
              <b>Comments</b>
              ${image.comments}
            </p>
            <p class="info-item">
              <b>Downloads</b>
              ${image.downloads}
            </p>
          </div>
        </a>
      </li>
    `
  )
  .join('');

  const gallery = document.querySelector('.gallery');
  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.refresh();
}

function clearGallery() {
  const gallery = document.querySelector('.gallery');
  gallery.innerHTML = '';
}

function showLoader() {
  const loader = document.querySelector('.loader');
  loader.classList.add('is-active');
}

function hideLoader() {
  const loader = document.querySelector('.loader');
  loader.classList.remove('is-active');
}

export { createGallery, clearGallery, showLoader, hideLoader };

