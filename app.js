const credentials = {
  username: 'cliente',
  password: 'galeria123',
};

function setAuth() {
  sessionStorage.setItem('isAuthenticated', 'true');
}

function clearAuth() {
  sessionStorage.removeItem('isAuthenticated');
}

function isAuthenticated() {
  return sessionStorage.getItem('isAuthenticated') === 'true';
}

function redirectToLogin() {
  window.location.href = 'login.html';
}

function protectPage() {
  if (!isAuthenticated()) {
    redirectToLogin();
  }
}

if (window.location.pathname.endsWith('gallery.html')) {
  protectPage();
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === credentials.username && password === credentials.password) {
      setAuth();
      window.location.href = 'gallery.html';
      return;
    }

    alert('Usuario o contraseña incorrectos.');
  });
}

const logoutButton = document.getElementById('logoutButton');
if (logoutButton) {
  logoutButton.addEventListener('click', () => {
    clearAuth();
    redirectToLogin();
  });
}

const photos = [
  {
    id: '1',
    src: 'assets/1.jpg',
    filename: '1.jpg',
  },
  {
    id: '2',
    src: 'assets/2.jpg',
    filename: '2.jpg',
  },
  {
    id: '3',
    src: 'assets/3.jpg',
    filename: '3.jpg',
  },
  {
    id: '4',
    src: 'assets/4.jpg',
    filename: '4.jpg',
  },
  {
    id: '5',
    src: 'assets/5.jpg',
    filename: '5.jpg',
  },
  {
    id: '6',
    src: 'assets/6.jpg',
    filename: '6.jpg',
  },
  {
    id: '7',
    src: 'assets/7.jpg',
    filename: '7.jpg',
  },
  {
    id: '8',
    src: 'assets/8.jpg',
    filename: '8.jpg',
  },
  {
    id: '9',
    src: 'assets/9.jpg',
    filename: '9.jpg',
  },
  {
    id: '10',
    src: 'assets/10.jpg',
    filename: '10.jpg',
  },
  {
    id: '11',
    src: 'assets/11.jpg',
    filename: '11.jpg',
  },
  {
    id: '12',
    src: 'assets/12.jpg',
    filename: '12.jpg',
  },
];

function renderGallery() {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;

  gallery.innerHTML = photos
    .map(
      (photo) => `
      <article class="card">
        <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        <div class="card-body">
         
          <div class="card-actions">
            <button class="primary-button" data-photo-id="${photo.id}">Ver</button>
            <a class="secondary-button" href="${photo.src}" download="${photo.filename}">Descargar</a>
          </div>
        </div>
      </article>
    `,
    )
    .join('');

  gallery.querySelectorAll('button[data-photo-id]').forEach((button) => {
    button.addEventListener('click', () => {
      const photoId = button.getAttribute('data-photo-id');
      openPreview(photoId);
    });
  });
}

function openPreview(photoId) {
  const photo = photos.find((item) => item.id === photoId);
  if (!photo) return;

  const modal = document.getElementById('previewModal');
  const previewImage = document.getElementById('previewImage');
  const downloadLink = document.getElementById('downloadLink');

  if (!modal || !previewImage || !downloadLink) return;

  previewImage.src = photo.src;
  previewImage.alt = photo.title;
  downloadLink.href = photo.src;
  downloadLink.download = photo.filename;
  downloadLink.textContent = `Descargar ${photo.filename}`;
  modal.classList.remove('hidden');
}

function closePreview() {
  const modal = document.getElementById('previewModal');
  if (!modal) return;
  modal.classList.add('hidden');
}

const closePreviewButton = document.getElementById('closePreview');
if (closePreviewButton) {
  closePreviewButton.addEventListener('click', closePreview);
}

const previewModal = document.getElementById('previewModal');
if (previewModal) {
  previewModal.addEventListener('click', (event) => {
    if (event.target === previewModal) {
      closePreview();
    }
  });
}

if (window.location.pathname.endsWith('gallery.html')) {
  renderGallery();
}
