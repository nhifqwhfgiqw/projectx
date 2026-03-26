const rooms = [
  {id:1, name:'Стандарт', price:120, category:'budget', image:'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', desc:'25м² • Двуспальная кровать • Мини-бар • Wi-Fi • Кондиционер'},
  {id:2, name:'Люкс', price:250, category:'premium', image:'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', desc:'45м² • Панорамное окно • Балкон • Кофе-машина • Халаты'},
  {id:3, name:'Президентский Сьют', price:450, category:'suite', image:'https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', desc:'70м² • Джакузи • Гостиная • Полная кухня • Вид на город'},
  {id:4, name:'Делюкс', price:320, category:'premium', image:'https://images.pexels.com/photos/261169/pexels-photo-261169.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', desc:'55м² • Отдельная спальня • Джакузи • Wi-Fi 1Gb/s'},
  {id:5, name:'Семейный', price:200, category:'budget', image:'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', desc:'60м² • 2 спальни • Детская зона • Игровая приставка'}
];

const galleryImages = [
  {url: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', title: 'Лобби отеля'},
  {url: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', title: 'Премиум номер'},
  {url: 'https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', title: 'Президентский сьют'},
  {url: 'https://images.pexels.com/photos/261169/pexels-photo-261169.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', title: 'Ресторан Gourmet'},
  {url: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', title: 'SPA & Бассейн'},
  {url: 'https://images.pexels.com/photos/2082103/pexels-photo-2082103.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', title: 'Винный бар'}
];

let currentRoomFilter = 'all';
let roomsToShow = 3;

document.addEventListener('DOMContentLoaded', () => {
  renderRooms();
  populateRoomSelect();
  renderGallery();
  initCustomCursor();
  initScrollProgress();
  initHeaderScroll();
  initHeroSlider();
  initFilters();
  initSearch();
  
  window.addEventListener('scroll', () => {
    const scrollTop = document.querySelector('.scroll-top');
    if (window.scrollY > 300) scrollTop.classList.add('visible');
    else scrollTop.classList.remove('visible');
  });
});

function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
}

function initScrollProgress() {
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.querySelector('.scroll-progress').style.width = scrolled + '%';
  });
}

function initHeaderScroll() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;
  
  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 5000);
}

function renderGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  if (!galleryGrid) return;
  
  galleryGrid.innerHTML = galleryImages.map((img, index) => `
    <div class="gallery-item" onclick="openGallery(${index})">
      <img src="${img.url}" alt="${img.title}" loading="lazy">
      <div class="gallery-overlay">
        <span>${img.title}</span>
      </div>
    </div>
  `).join('');
}

function renderRooms() {
  let filtered = rooms;
  if(currentRoomFilter !== 'all') filtered = rooms.filter(r => r.category === currentRoomFilter);
  
  const searchTerm = document.getElementById('search')?.value.toLowerCase() || '';
  if(searchTerm) filtered = filtered.filter(r => r.name.toLowerCase().includes(searchTerm) || r.desc.toLowerCase().includes(searchTerm));
  
  const toShow = filtered.slice(0, roomsToShow);
  const grid = document.getElementById('rooms-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  toShow.forEach(room => {
    const card = document.createElement('div');
    card.className = 'room-card';
    card.innerHTML = `
      <img src="${room.image}" alt="${room.name}" loading="lazy">
      <div class="room-body">
        <h3>${room.name}</h3>
        <p>${room.desc}</p>
        <div class="room-price">${room.price} BYN/сутки</div>
        <button onclick="selectRoom(${room.id})" class="btn-primary" style="padding: 10px 25px; font-size: 0.85rem;">Забронировать</button>
      </div>
    `;
    grid.appendChild(card);
  });
  
  const loadMoreBtn = document.querySelector('.load-more');
  if(loadMoreBtn) loadMoreBtn.style.display = filtered.length <= roomsToShow ? 'none' : 'block';
}

function loadMoreRooms() {
  roomsToShow += 3;
  renderRooms();
}

function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentRoomFilter = btn.dataset.price;
      roomsToShow = 3;
      renderRooms();
    });
  });
}

function initSearch() {
  const searchInput = document.getElementById('search');
  if(searchInput) searchInput.addEventListener('input', () => {
    roomsToShow = 3;
    renderRooms();
  });
}

function showModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

function hideModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function populateRoomSelect() {
  const select = document.getElementById('room-select');
  if (!select) return;
  
  rooms.forEach(room => {
    const option = document.createElement('option');
    option.value = room.id;
    option.textContent = `${room.name} — ${room.price} BYN/сутки`;
    select.appendChild(option);
  });
}

function selectRoom(id) {
  const select = document.getElementById('room-select');
  if (select) {
    select.value = id;
    showModal();
  }
}

document.getElementById('booking-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('guest-name')?.value;
  const phone = document.getElementById('guest-phone')?.value;
  alert(`✅ Бронь подтверждена!\nГость: ${name}\nТелефон: ${phone}\nМенеджер перезвонит через 5 минут.`);
  this.reset();
  hideModal();
});

document.getElementById('callback-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('✅ Спасибо! Мы свяжемся с вами в ближайшее время.');
  this.reset();
});

window.onclick = function(event) {
  const modal = document.getElementById('booking-modal');
  if (event.target === modal) hideModal();
};

function scrollTo(section) {
  document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openGallery(index) {
  const modal = document.createElement('div');
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.background = 'rgba(0,0,0,0.95)';
  modal.style.zIndex = '10000';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.cursor = 'pointer';
  
  const img = document.createElement('img');
  img.src = galleryImages[index].url;
  img.style.maxWidth = '90%';
  img.style.maxHeight = '90%';
  img.style.objectFit = 'contain';
  img.style.border = '2px solid var(--gold)';
  
  const title = document.createElement('div');
  title.textContent = galleryImages[index].title;
  title.style.position = 'absolute';
  title.style.bottom = '30px';
  title.style.left = '50%';
  title.style.transform = 'translateX(-50%)';
  title.style.color = 'var(--gold)';
  title.style.fontSize = '1rem';
  title.style.letterSpacing = '2px';
  
  modal.appendChild(img);
  modal.appendChild(title);
  modal.onclick = () => modal.remove();
  document.body.appendChild(modal);
}

function toggleMobileMenu() {
  const nav = document.querySelector('.nav-links');
  if (nav) {
    if (nav.style.display === 'flex') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '80px';
      nav.style.left = '0';
      nav.style.width = '100%';
      nav.style.background = 'var(--dark-bg)';
      nav.style.padding = '30px';
      nav.style.gap = '20px';
      nav.style.borderBottom = '1px solid var(--border-color)';
    }
  }
}