let store = loadStore();
let cart = JSON.parse(localStorage.getItem('rs_seafood_cart_v1') || '[]');

let currentNavFilter = 'all';
let currentCategory = 'ทั้งหมด';
let currentCookStyle = 'ทั้งหมด';
let currentSearch = '';
let currentHeroIndex = 0;
let heroTimer = null;

function initApp() {
  applySavedTheme();
  renderAllStorefront();
  startHeroAutoPlay();
  updateCartBadge();
}

function saveCart() {
  localStorage.setItem('rs_seafood_cart_v1', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = totalQty;
}

function renderAllStorefront() {
  store = loadStore();
  renderSettings();
  renderHeroSlides();
  renderCategories();
  renderDishes();
  renderLatestUpdates();
  renderRankingList();
}

function renderSettings() {
  const s = store.settings;
  document.getElementById('topAnnouncement').textContent = s.announcement;
  document.querySelector('#brandLogo .logo-text').textContent = s.siteName;
  document.getElementById('introTitle').textContent = s.introTitle;
  document.getElementById('introDesc').textContent = s.introDesc;
  document.getElementById('footerBrand').textContent = s.siteName;
  document.getElementById('footerAddress').textContent = s.address;
  document.getElementById('footerPhone').textContent = s.phone;
  document.getElementById('footerHours').textContent = s.hours;
}

function renderHeroSlides() {
  const slidesContainer = document.getElementById('heroSlides');
  const dotsContainer = document.getElementById('heroDots');
  const slides = store.heroSlides;

  if (!slides || slides.length === 0) {
    document.getElementById('heroSection').style.display = 'none';
    return;
  }
  document.getElementById('heroSection').style.display = 'block';
  if (currentHeroIndex >= slides.length) currentHeroIndex = 0;

  slidesContainer.innerHTML = slides
    .map(
      (slide, idx) => `
      <div class="hero-slide ${idx === currentHeroIndex ? 'active' : ''}">
        <div class="hero-slide-bg" style="background-image: url('${escapeAttr(slide.image)}')"></div>
        <div class="hero-slide-overlay"></div>
        <div class="hero-content">
          <h1 class="hero-title">${escapeHtml(slide.title)}</h1>
          <div class="hero-meta">
            <span class="hero-rating-pill">★ ${escapeHtml(slide.rating)}</span>
            <span>ประเภท: <strong>${escapeHtml(slide.typeLabel)}</strong></span>
            <span>• หมวดหมู่: ${escapeHtml(slide.tags)}</span>
          </div>
          <p class="hero-desc">${escapeHtml(slide.description)}</p>
          <button class="hero-cta-btn" onclick="openHeroTarget('${escapeAttr(slide.dishId)}')">
            ${escapeHtml(slide.ctaText)} &#8250;
          </button>
        </div>
      </div>`
    )
    .join('');

  dotsContainer.innerHTML = slides
    .map(
      (_, idx) =>
        `<button class="hero-dot ${idx === currentHeroIndex ? 'active' : ''}" onclick="goToHeroSlide(${idx})" aria-label="Slide ${idx + 1}"></button>`
    )
    .join('');
}

function goToHeroSlide(index) {
  const slides = store.heroSlides;
  if (!slides.length) return;
  currentHeroIndex = (index + slides.length) % slides.length;
  renderHeroSlides();
  startHeroAutoPlay();
}

function nextHeroSlide() {
  goToHeroSlide(currentHeroIndex + 1);
}

function prevHeroSlide() {
  goToHeroSlide(currentHeroIndex - 1);
}

function startHeroAutoPlay() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    if (store.heroSlides.length > 1) {
      currentHeroIndex = (currentHeroIndex + 1) % store.heroSlides.length;
      renderHeroSlides();
    }
  }, 6000);
}

function openHeroTarget(dishId) {
  if (dishId && store.dishes.some((d) => d.id === dishId)) {
    openDishModal(dishId);
  } else {
    document.getElementById('menu-section').scrollIntoView({ behavior: 'smooth' });
  }
}

function renderCategories() {
  const listEl = document.getElementById('categoryTagList');
  listEl.innerHTML = store.categories
    .map(
      (cat) => `
      <button class="tag-pill ${currentCategory === cat ? 'active' : ''}" onclick="selectCategory('${escapeAttr(cat)}')">
        ${escapeHtml(cat)}
      </button>`
    )
    .join('');
}

function selectCategory(cat) {
  currentCategory = cat;
  renderCategories();
  renderDishes();
}

function selectCookStyle(style, btnEl) {
  currentCookStyle = style;
  document.querySelectorAll('#cookStyleTabs .style-tab').forEach((b) => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderDishes();
}

function setNavFilter(filter, el) {
  currentNavFilter = filter;
  document.querySelectorAll('.nav-links .nav-link[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === filter);
  });
  renderDishes();
}

function handleSearch(val) {
  currentSearch = val.trim().toLowerCase();
  renderDishes();
}

function resetAllFilters() {
  currentNavFilter = 'all';
  currentCategory = 'ทั้งหมด';
  currentCookStyle = 'ทั้งหมด';
  currentSearch = '';
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.nav-links .nav-link[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === 'all');
  });
  document.querySelectorAll('#cookStyleTabs .style-tab').forEach((b, i) => {
    b.classList.toggle('active', i === 0);
  });
  renderCategories();
  renderDishes();
}

function getFilteredDishes() {
  return store.dishes.filter((dish) => {
    if (currentNavFilter === 'fresh' && !dish.isFresh) return false;
    if (currentNavFilter === 'recommended' && !dish.isRecommended) return false;
    if (currentNavFilter === 'sets' && !dish.isSet && dish.category !== 'เซ็ตสุดคุ้ม') return false;
    if (currentCategory !== 'ทั้งหมด' && dish.category !== currentCategory) return false;
    if (currentCookStyle !== 'ทั้งหมด' && dish.cookStyle !== currentCookStyle) return false;
    if (currentSearch) {
      const hay = `${dish.name} ${dish.subtitle} ${dish.category} ${dish.description}`.toLowerCase();
      if (!hay.includes(currentSearch)) return false;
    }
    return true;
  });
}

function renderDishes() {
  const grid = document.getElementById('dishGrid');
  const empty = document.getElementById('emptyState');
  const countLabel = document.getElementById('dishCountLabel');
  const list = getFilteredDishes();

  countLabel.textContent = `(${list.length} เมนู)`;

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  grid.innerHTML = list
    .map(
      (dish) => `
      <article class="dish-card" onclick="openDishModal('${escapeAttr(dish.id)}')">
        <div class="dish-thumb-wrap">
          <img class="dish-thumb" src="${escapeAttr(dish.image)}" alt="${escapeAttr(dish.name)}" loading="lazy" />
          ${dish.badge ? `<span class="dish-badge-top">${escapeHtml(dish.badge)}</span>` : ''}
          <span class="dish-badge-price">฿${dish.price.toLocaleString()}</span>
          ${!dish.available ? `<div class="dish-soldout-overlay">หมดชั่วคราว</div>` : ''}
        </div>
        <div class="dish-title">${escapeHtml(dish.name)}</div>
        <div class="dish-subtitle">${escapeHtml(dish.subtitle)}</div>
        <div class="dish-rating">
          <span class="stars">★★★★★</span>
          <span>${dish.rating}</span>
        </div>
      </article>`
    )
    .join('');
}

function renderLatestUpdates() {
  const container = document.getElementById('latestUpdatesGrid');
  const latest = store.dishes.slice(0, 6);
  container.innerHTML = latest
    .map(
      (dish) => `
      <div class="update-card" onclick="openDishModal('${escapeAttr(dish.id)}')">
        <img class="update-thumb" src="${escapeAttr(dish.image)}" alt="${escapeAttr(dish.name)}" />
        <div class="update-info">
          <div class="update-title">${escapeHtml(dish.name)}</div>
          <div class="update-row">
            <span>ราคา ฿${dish.price.toLocaleString()}</span>
            <span>${escapeHtml(dish.updatedAt || 'วันนี้')}</span>
          </div>
          <div class="update-row">
            <span>หมวด: ${escapeHtml(dish.category)}</span>
            <span>★ ${dish.rating}</span>
          </div>
        </div>
      </div>`
    )
    .join('');
}

function renderRankingList() {
  const container = document.getElementById('rankingList');
  const top = [...store.dishes].sort((a, b) => (b.ordersCount || 0) - (a.ordersCount || 0)).slice(0, 5);
  container.innerHTML = top
    .map(
      (dish, idx) => `
      <div class="rank-item" onclick="openDishModal('${escapeAttr(dish.id)}')">
        <div class="rank-num ${idx === 0 ? 'top-1' : idx === 1 ? 'top-2' : idx === 2 ? 'top-3' : ''}">${idx + 1}</div>
        <img class="rank-thumb" src="${escapeAttr(dish.image)}" alt="${escapeAttr(dish.name)}" />
        <div class="rank-info">
          <div class="rank-title">${escapeHtml(dish.name)}</div>
          <div class="rank-meta">${escapeHtml(dish.category)} • ฿${dish.price.toLocaleString()} • ★ ${dish.rating}</div>
        </div>
      </div>`
    )
    .join('');
}

/* ==================== DISH DETAIL MODAL ==================== */
let modalQty = 1;

function openDishModal(dishId) {
  const dish = store.dishes.find((d) => d.id === dishId);
  if (!dish) return;
  modalQty = 1;

  const body = document.getElementById('dishModalBody');
  body.innerHTML = `
    <div class="dish-detail-layout">
      <img class="dish-detail-img" src="${escapeAttr(dish.image)}" alt="${escapeAttr(dish.name)}" />
      <div class="dish-detail-info">
        <h2>${escapeHtml(dish.name)}</h2>
        <div class="dish-detail-tags">
          <span class="detail-chip">${escapeHtml(dish.category)}</span>
          <span class="detail-chip">${escapeHtml(dish.cookStyle)}</span>
          <span class="detail-chip">★ ${dish.rating} (${dish.ordersCount || 0} ออเดอร์)</span>
        </div>
        <div class="dish-detail-price-row">
          <span class="detail-price">฿${dish.price.toLocaleString()}</span>
          ${dish.oldPrice ? `<span class="detail-old-price">฿${dish.oldPrice.toLocaleString()}</span>` : ''}
        </div>
        <p class="dish-detail-desc">${escapeHtml(dish.description)}</p>
        ${
          dish.available
            ? `
          <div class="qty-row">
            <span>จำนวน:</span>
            <div class="qty-control">
              <button type="button" onclick="changeModalQty(-1)">-</button>
              <span id="modalQtyValue">1</span>
              <button type="button" onclick="changeModalQty(1)">+</button>
            </div>
          </div>
          <button class="btn-primary btn-full" onclick="addToCart('${escapeAttr(dish.id)}')">
            เพิ่มลงตะกร้า • ฿<span id="modalSubtotal">${dish.price.toLocaleString()}</span>
          </button>`
            : `<button class="btn-secondary btn-full" disabled>ขออภัย เมนูนี้หมดชั่วคราว</button>`
        }
      </div>
    </div>
  `;
  body.dataset.unitPrice = dish.price;
  openModal('dishModal');
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById('modalQtyValue').textContent = modalQty;
  const unitPrice = Number(document.getElementById('dishModalBody').dataset.unitPrice || 0);
  document.getElementById('modalSubtotal').textContent = (unitPrice * modalQty).toLocaleString();
}

function addToCart(dishId) {
  const dish = store.dishes.find((d) => d.id === dishId);
  if (!dish) return;
  const existing = cart.find((c) => c.id === dishId);
  if (existing) {
    existing.qty += modalQty;
  } else {
    cart.push({ id: dish.id, name: dish.name, price: dish.price, image: dish.image, qty: modalQty });
  }
  saveCart();
  closeModal('dishModal');
  showToast(`เพิ่ม "${dish.name}" ลงตะกร้าแล้ว`);
}

/* ==================== CART & CHECKOUT ==================== */
function openCartModal() {
  renderCartModal();
  openModal('cartModal');
}

function renderCartModal() {
  const container = document.getElementById('cartItemsContainer');
  const form = document.getElementById('cartCheckoutForm');

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding: 28px;">ยังไม่มีสินค้าในตะกร้า เลือกเมนูซีฟู้ดอร่อยๆ ได้เลย!</div>`;
    form.style.display = 'none';
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${escapeAttr(item.image)}" alt="${escapeAttr(item.name)}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${escapeHtml(item.name)}</div>
          <div class="cart-item-price">฿${item.price.toLocaleString()} × ${item.qty} = ฿${(item.price * item.qty).toLocaleString()}</div>
        </div>
        <div class="qty-control">
          <button type="button" onclick="updateCartItemQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" onclick="updateCartItemQty(${idx}, 1)">+</button>
        </div>
        <button class="btn-danger btn-sm" onclick="removeCartItem(${idx})">ลบ</button>
      </div>`
    )
    .join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cartTotalPrice').textContent = `฿${total.toLocaleString()}`;
  form.style.display = 'block';
}

function updateCartItemQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCartModal();
}

function removeCartItem(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCartModal();
}

function toggleOrderAddressLabel() {
  const type = document.getElementById('orderType').value;
  const label = document.getElementById('orderLocationLabel');
  const input = document.getElementById('orderLocation');
  if (type === 'ทานที่ร้าน') {
    label.textContent = 'หมายเลขโต๊ะ';
    input.placeholder = 'เช่น โต๊ะ A5';
  } else if (type === 'เดลิเวอรี่') {
    label.textContent = 'ที่อยู่จัดส่ง';
    input.placeholder = 'บ้านเลขที่, ซอย, ถนน...';
  } else {
    label.textContent = 'เวลามารับโดยประมาณ';
    input.placeholder = 'เช่น อีก 30 นาที';
  }
}

function submitCustomerOrder() {
  const name = document.getElementById('orderCustomerName').value.trim();
  const phone = document.getElementById('orderCustomerPhone').value.trim();
  const orderType = document.getElementById('orderType').value;
  const location = document.getElementById('orderLocation').value.trim();
  const note = document.getElementById('orderNote').value.trim();

  if (!name || !phone) {
    showToast('กรุณากรอกชื่อและเบอร์โทรศัพท์');
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const now = new Date();
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const newOrder = {
    id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
    customerName: name,
    customerPhone: phone,
    orderType,
    location: location || '-',
    note: note || '-',
    items: cart.map((c) => ({ id: c.id, name: c.name, price: c.price, qty: c.qty })),
    total,
    status: 'รอดำเนินการ',
    createdAt: timeStr,
  };

  store = loadStore();
  store.orders.unshift(newOrder);
  // Increment dish order counts
  cart.forEach((c) => {
    const d = store.dishes.find((dish) => dish.id === c.id);
    if (d) d.ordersCount = (d.ordersCount || 0) + c.qty;
  });
  saveStore(store);

  cart = [];
  saveCart();
  closeModal('cartModal');
  renderAllStorefront();
  showToast(`สั่งอาหารสำเร็จ! เลขออเดอร์ ${newOrder.id}`);
}

/* ==================== THEME & MODAL UTILS ==================== */
function toggleTheme() {
  const isLight = document.getElementById('themeToggle').checked;
  document.body.classList.toggle('light-mode', isLight);
  document.getElementById('themeLabel').textContent = isLight ? 'LIGHT' : 'DARK';
  localStorage.setItem('rs_seafood_theme', isLight ? 'light' : 'dark');
}

function applySavedTheme() {
  const saved = localStorage.getItem('rs_seafood_theme');
  const isLight = saved === 'light';
  document.body.classList.toggle('light-mode', isLight);
  document.getElementById('themeToggle').checked = isLight;
  document.getElementById('themeLabel').textContent = isLight ? 'LIGHT' : 'DARK';
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) closeModal(id);
}

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}

document.addEventListener('DOMContentLoaded', initApp);
