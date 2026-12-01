const ADMIN_USER = 'Prct';
const ADMIN_PASS = 'Prct2522';
const ADMIN_SESSION_KEY = 'rs_seafood_admin_logged_in';

let currentAdminTab = 'overview';
let editingDishId = null;
let editingHeroId = null;
let adminOrderFilter = 'ทั้งหมด';

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function handleAdminClick() {
  if (isAdminLoggedIn()) {
    openAdminDashboard();
  } else {
    document.getElementById('loginError').style.display = 'none';
    document.getElementById('adminUsername').value = '';
    document.getElementById('adminPassword').value = '';
    openModal('adminLoginModal');
  }
}

function submitAdminLogin(event) {
  event.preventDefault();
  const user = document.getElementById('adminUsername').value.trim();
  const pass = document.getElementById('adminPassword').value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    closeModal('adminLoginModal');
    openAdminDashboard();
    showToast('เข้าสู่ระบบแอดมินสำเร็จ');
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
}

function logoutAdmin() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  closeAdminDashboard();
  showToast('ออกจากระบบแอดมินแล้ว');
}

function openAdminDashboard() {
  store = loadStore();
  updatePendingBadge();
  openModal('adminDashboardModal');
  renderAdminTab();
}

function closeAdminDashboard() {
  closeModal('adminDashboardModal');
  renderAllStorefront();
}

function updatePendingBadge() {
  const pending = store.orders.filter((o) => o.status === 'รอดำเนินการ').length;
  const badge = document.getElementById('adminPendingBadge');
  if (badge) badge.textContent = pending;
}

function switchAdminTab(tab, btnEl) {
  currentAdminTab = tab;
  editingDishId = null;
  editingHeroId = null;
  document.querySelectorAll('.admin-tab-btn').forEach((b) => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderAdminTab();
}

function renderAdminTab() {
  store = loadStore();
  updatePendingBadge();
  const main = document.getElementById('adminMainContent');

  if (currentAdminTab === 'overview') renderAdminOverview(main);
  else if (currentAdminTab === 'menu') renderAdminMenu(main);
  else if (currentAdminTab === 'hero') renderAdminHero(main);
  else if (currentAdminTab === 'orders') renderAdminOrders(main);
  else if (currentAdminTab === 'categories') renderAdminCategories(main);
  else if (currentAdminTab === 'settings') renderAdminSettings(main);
}

/* ==================== 1. OVERVIEW ==================== */
function renderAdminOverview(main) {
  const totalRevenue = store.orders
    .filter((o) => o.status !== 'ยกเลิก')
    .reduce((sum, o) => sum + o.total, 0);
  const pendingCount = store.orders.filter((o) => o.status === 'รอดำเนินการ').length;
  const availableCount = store.dishes.filter((d) => d.available).length;

  main.innerHTML = `
    <div class="admin-header-row">
      <h2>ภาพรวมระบบหลังบ้าน</h2>
      <button class="btn-blue" onclick="switchAdminTab('menu', document.querySelectorAll('.admin-tab-btn')[1])">+ เพิ่มเมนูใหม่</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">ยอดขายรวม (ไม่รวมยกเลิก)</div>
        <div class="stat-value">฿${totalRevenue.toLocaleString()}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">ออเดอร์ทั้งหมด</div>
        <div class="stat-value">${store.orders.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">ออเดอร์รอดำเนินการ</div>
        <div class="stat-value" style="color: #fbbf24;">${pendingCount}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">เมนูพร้อมจำหน่าย</div>
        <div class="stat-value" style="color: #4ade80;">${availableCount} / ${store.dishes.length}</div>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-header-row" style="margin-bottom: 12px;">
        <h3 style="font-size: 16px;">ออเดอร์ล่าสุด</h3>
        <button class="btn-secondary btn-sm" onclick="switchAdminTab('orders', document.querySelectorAll('.admin-tab-btn')[3])">จัดการออเดอร์ทั้งหมด</button>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>รหัส</th>
              <th>ลูกค้า</th>
              <th>ประเภท / สถานที่</th>
              <th>ยอดรวม</th>
              <th>สถานะ</th>
              <th>เวลา</th>
            </tr>
          </thead>
          <tbody>
            ${
              store.orders.slice(0, 6).map(
                (o) => `
              <tr>
                <td><strong>${escapeHtml(o.id)}</strong></td>
                <td>${escapeHtml(o.customerName)} (${escapeHtml(o.customerPhone)})</td>
                <td>${escapeHtml(o.orderType)} • ${escapeHtml(o.location)}</td>
                <td><strong>฿${o.total.toLocaleString()}</strong></td>
                <td>${renderStatusPill(o.status)}</td>
                <td>${escapeHtml(o.createdAt)}</td>
              </tr>`
              ).join('') || '<tr><td colspan="6" style="text-align:center;">ยังไม่มีออเดอร์</td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ==================== 2. MENU MANAGEMENT ==================== */
function renderAdminMenu(main) {
  const editingDish = editingDishId ? store.dishes.find((d) => d.id === editingDishId) : null;

  main.innerHTML = `
    <div class="admin-header-row">
      <h2>จัดการเมนูอาหาร (${store.dishes.length} รายการ)</h2>
    </div>

    <div class="admin-card">
      <h3 style="font-size: 16px; margin-bottom: 14px;">
        ${editingDish ? `แก้ไขเมนู: ${escapeHtml(editingDish.name)}` : 'เพิ่มเมนูอาหารใหม่'}
      </h3>
      <form onsubmit="saveAdminDish(event)">
        <div class="form-row-2">
          <div class="form-group">
            <label>ชื่อเมนู *</label>
            <input type="text" id="dishName" required value="${editingDish ? escapeAttr(editingDish.name) : ''}" placeholder="เช่น ปูทะเลนึ่งซีอิ๊ว" />
          </div>
          <div class="form-group">
            <label>คำโปรยสั้นๆ (Subtitle)</label>
            <input type="text" id="dishSubtitle" value="${editingDish ? escapeAttr(editingDish.subtitle) : ''}" placeholder="เช่น ปูเป็นๆ เนื้อแน่นหวาน" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>หมวดหมู่</label>
            <select id="dishCategory">
              ${store.categories
                .map(
                  (c) =>
                    `<option value="${escapeAttr(c)}" ${editingDish && editingDish.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-group">
            <label>วิธีการปรุง</label>
            <select id="dishCookStyle">
              ${['ย่าง/เผา', 'ผัด/ทอด', 'ต้ม/นึ่ง/ยำ']
                .map(
                  (s) =>
                    `<option value="${s}" ${editingDish && editingDish.cookStyle === s ? 'selected' : ''}>${s}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>ราคาขาย (บาท) *</label>
            <input type="number" id="dishPrice" required min="1" value="${editingDish ? editingDish.price : ''}" placeholder="450" />
          </div>
          <div class="form-group">
            <label>ราคาปกติก่อนลด (ถ้ามี)</label>
            <input type="number" id="dishOldPrice" min="0" value="${editingDish && editingDish.oldPrice ? editingDish.oldPrice : ''}" placeholder="520" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>ป้ายกำกับมุมขวาบน (เช่น BESTSELLER, HOT, NEW, FRESH)</label>
            <input type="text" id="dishBadge" value="${editingDish ? escapeAttr(editingDish.badge || '') : 'NEW'}" />
          </div>
          <div class="form-group">
            <label>คะแนนรีวิว (1.0 - 5.0)</label>
            <input type="number" step="0.1" min="1" max="5" id="dishRating" value="${editingDish ? editingDish.rating : '4.9'}" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>ลิงก์รูปภาพ (URL หรือ path เช่น images/curry-crab.jpg)</label>
            <input type="text" id="dishImage" value="${editingDish ? escapeAttr(editingDish.image) : 'images/hero-platter.jpg'}" />
          </div>
          <div class="form-group">
            <label>หรืออัปโหลดรูปจากเครื่อง</label>
            <input type="file" accept="image/*" onchange="handleImageUpload(event, 'dishImage')" />
          </div>
        </div>

        <div class="form-group">
          <label>รายละเอียดเมนู</label>
          <textarea id="dishDesc" rows="2" placeholder="อธิบายวัตถุดิบและรสชาติ...">${editingDish ? escapeHtml(editingDish.description) : ''}</textarea>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 16px; font-size: 13.5px;">
          <label><input type="checkbox" id="dishFresh" ${!editingDish || editingDish.isFresh ? 'checked' : ''} /> อาหารทะเลสด</label>
          <label><input type="checkbox" id="dishRec" ${editingDish && editingDish.isRecommended ? 'checked' : ''} /> เมนูแนะนำ</label>
          <label><input type="checkbox" id="dishSet" ${editingDish && editingDish.isSet ? 'checked' : ''} /> โปรโมชั่น & เซ็ต</label>
          <label><input type="checkbox" id="dishAvail" ${!editingDish || editingDish.available ? 'checked' : ''} /> พร้อมจำหน่าย</label>
        </div>

        <div style="display: flex; gap: 10px;">
          <button type="submit" class="btn-primary">${editingDish ? 'บันทึกการแก้ไข' : 'เพิ่มเมนูอาหาร'}</button>
          ${editingDish ? `<button type="button" class="btn-secondary" onclick="cancelEditDish()">ยกเลิก</button>` : ''}
        </div>
      </form>
    </div>

    <div class="admin-card">
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>รูป</th>
              <th>ชื่อเมนู</th>
              <th>หมวดหมู่</th>
              <th>ราคา</th>
              <th>สถานะ</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${store.dishes
              .map(
                (d) => `
              <tr>
                <td><img class="admin-thumb" src="${escapeAttr(d.image)}" alt="" /></td>
                <td>
                  <strong>${escapeHtml(d.name)}</strong><br/>
                  <span style="color: var(--text-muted); font-size: 12px;">${escapeHtml(d.subtitle)}</span>
                </td>
                <td>${escapeHtml(d.category)} (${escapeHtml(d.cookStyle)})</td>
                <td><strong>฿${d.price.toLocaleString()}</strong></td>
                <td>
                  <button class="btn-sm ${d.available ? 'btn-blue' : 'btn-secondary'}" onclick="toggleDishAvailability('${escapeAttr(d.id)}')">
                    ${d.available ? 'พร้อมขาย' : 'หมดชั่วคราว'}
                  </button>
                </td>
                <td>
                  <div style="display: flex; gap: 6px;">
                    <button class="btn-secondary btn-sm" onclick="editDish('${escapeAttr(d.id)}')">แก้ไข</button>
                    <button class="btn-danger btn-sm" onclick="deleteDish('${escapeAttr(d.id)}')">ลบ</button>
                  </div>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function saveAdminDish(event) {
  event.preventDefault();
  const name = document.getElementById('dishName').value.trim();
  const subtitle = document.getElementById('dishSubtitle').value.trim();
  const category = document.getElementById('dishCategory').value;
  const cookStyle = document.getElementById('dishCookStyle').value;
  const price = Number(document.getElementById('dishPrice').value);
  const oldPriceVal = document.getElementById('dishOldPrice').value;
  const oldPrice = oldPriceVal ? Number(oldPriceVal) : null;
  const badge = document.getElementById('dishBadge').value.trim();
  const rating = Number(document.getElementById('dishRating').value) || 4.8;
  const image = document.getElementById('dishImage').value.trim() || 'images/hero-platter.jpg';
  const description = document.getElementById('dishDesc').value.trim();
  const isFresh = document.getElementById('dishFresh').checked;
  const isRecommended = document.getElementById('dishRec').checked;
  const isSet = document.getElementById('dishSet').checked;
  const available = document.getElementById('dishAvail').checked;

  store = loadStore();
  if (editingDishId) {
    const idx = store.dishes.findIndex((d) => d.id === editingDishId);
    if (idx !== -1) {
      store.dishes[idx] = {
        ...store.dishes[idx],
        name,
        subtitle,
        category,
        cookStyle,
        price,
        oldPrice,
        badge,
        rating,
        image,
        description,
        isFresh,
        isRecommended,
        isSet,
        available,
        updatedAt: 'อัปเดตเมื่อสักครู่',
      };
    }
    editingDishId = null;
    showToast('แก้ไขเมนูเรียบร้อยแล้ว');
  } else {
    store.dishes.unshift({
      id: 'dish-' + Date.now(),
      name,
      subtitle,
      category,
      cookStyle,
      price,
      oldPrice,
      badge,
      rating,
      ordersCount: 0,
      image,
      description,
      isFresh,
      isRecommended,
      isSet,
      available,
      updatedAt: 'เพิ่มใหม่วันนี้',
    });
    showToast('เพิ่มเมนูใหม่เรียบร้อยแล้ว');
  }

  saveStore(store);
  renderAdminMenu(document.getElementById('adminMainContent'));
}

function editDish(id) {
  editingDishId = id;
  renderAdminMenu(document.getElementById('adminMainContent'));
  document.getElementById('adminMainContent').scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEditDish() {
  editingDishId = null;
  renderAdminMenu(document.getElementById('adminMainContent'));
}

function toggleDishAvailability(id) {
  store = loadStore();
  const dish = store.dishes.find((d) => d.id === id);
  if (dish) {
    dish.available = !dish.available;
    saveStore(store);
    renderAdminMenu(document.getElementById('adminMainContent'));
    showToast(`อัปเดตสถานะ "${dish.name}" แล้ว`);
  }
}

function deleteDish(id) {
  if (!confirm('ต้องการลบเมนูนี้ใช่หรือไม่?')) return;
  store = loadStore();
  store.dishes = store.dishes.filter((d) => d.id !== id);
  saveStore(store);
  renderAdminMenu(document.getElementById('adminMainContent'));
  showToast('ลบเมนูเรียบร้อยแล้ว');
}

/* ==================== 3. HERO BANNER MANAGEMENT ==================== */
function renderAdminHero(main) {
  const editingHero = editingHeroId ? store.heroSlides.find((h) => h.id === editingHeroId) : null;

  main.innerHTML = `
    <div class="admin-header-row">
      <h2>จัดการแบนเนอร์ Hero หน้าแรก (${store.heroSlides.length} สไลด์)</h2>
    </div>

    <div class="admin-card">
      <h3 style="font-size: 16px; margin-bottom: 14px;">${editingHero ? 'แก้ไขแบนเนอร์' : 'เพิ่มแบนเนอร์ใหม่'}</h3>
      <form onsubmit="saveAdminHero(event)">
        <div class="form-row-2">
          <div class="form-group">
            <label>หัวข้อแบนเนอร์ *</label>
            <input type="text" id="heroTitle" required value="${editingHero ? escapeAttr(editingHero.title) : ''}" placeholder="เช่น โปรโมชั่นซีฟู้ดบุฟเฟ่ต์" />
          </div>
          <div class="form-group">
            <label>ป้ายประเภท (เช่น เมนูแนะนำ)</label>
            <input type="text" id="heroType" value="${editingHero ? escapeAttr(editingHero.typeLabel) : 'เมนูแนะนำ'}" />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>แท็กหมวดหมู่</label>
            <input type="text" id="heroTags" value="${editingHero ? escapeAttr(editingHero.tags) : 'กุ้งแม่น้ำ, ปูทะเล, น้ำจิ้มรสเด็ด'}" />
          </div>
          <div class="form-group">
            <label>คะแนน</label>
            <input type="text" id="heroRating" value="${editingHero ? escapeAttr(editingHero.rating) : '4.9'}" />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>ข้อความปุ่ม CTA</label>
            <input type="text" id="heroCta" value="${editingHero ? escapeAttr(editingHero.ctaText) : 'สั่งเลยตอนนี้'}" />
          </div>
          <div class="form-group">
            <label>ลิงก์ไปยังเมนู</label>
            <select id="heroDishId">
              <option value="">-- เลื่อนไปที่รายการเมนู --</option>
              ${store.dishes
                .map(
                  (d) =>
                    `<option value="${escapeAttr(d.id)}" ${editingHero && editingHero.dishId === d.id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>รูปภาพแบนเนอร์ (URL หรือ path)</label>
            <input type="text" id="heroImage" value="${editingHero ? escapeAttr(editingHero.image) : 'images/hero-platter.jpg'}" />
          </div>
          <div class="form-group">
            <label>หรืออัปโหลดรูปภาพ</label>
            <input type="file" accept="image/*" onchange="handleImageUpload(event, 'heroImage')" />
          </div>
        </div>
        <div class="form-group">
          <label>คำอธิบายสั้นๆ</label>
          <textarea id="heroDesc" rows="2">${editingHero ? escapeHtml(editingHero.description) : ''}</textarea>
        </div>
        <div style="display: flex; gap: 10px;">
          <button type="submit" class="btn-primary">${editingHero ? 'บันทึกการแก้ไข' : 'เพิ่มแบนเนอร์'}</button>
          ${editingHero ? `<button type="button" class="btn-secondary" onclick="editingHeroId=null; renderAdminHero(document.getElementById('adminMainContent'))">ยกเลิก</button>` : ''}
        </div>
      </form>
    </div>

    <div class="admin-card">
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>รูป</th>
              <th>หัวข้อ</th>
              <th>ปุ่ม CTA</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${store.heroSlides
              .map(
                (h) => `
              <tr>
                <td><img class="admin-thumb" style="width:80px;height:46px;" src="${escapeAttr(h.image)}" alt="" /></td>
                <td><strong>${escapeHtml(h.title)}</strong><br/><span style="font-size:12px;color:var(--text-muted);">${escapeHtml(h.tags)}</span></td>
                <td>${escapeHtml(h.ctaText)}</td>
                <td>
                  <div style="display:flex;gap:6px;">
                    <button class="btn-secondary btn-sm" onclick="editingHeroId='${escapeAttr(h.id)}'; renderAdminHero(document.getElementById('adminMainContent'))">แก้ไข</button>
                    <button class="btn-danger btn-sm" onclick="deleteHero('${escapeAttr(h.id)}')">ลบ</button>
                  </div>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function saveAdminHero(event) {
  event.preventDefault();
  const slideData = {
    id: editingHeroId || 'hero-' + Date.now(),
    title: document.getElementById('heroTitle').value.trim(),
    typeLabel: document.getElementById('heroType').value.trim(),
    tags: document.getElementById('heroTags').value.trim(),
    rating: document.getElementById('heroRating').value.trim() || '4.9',
    ctaText: document.getElementById('heroCta').value.trim() || 'ดูรายละเอียด',
    dishId: document.getElementById('heroDishId').value,
    image: document.getElementById('heroImage').value.trim() || 'images/hero-platter.jpg',
    description: document.getElementById('heroDesc').value.trim(),
  };

  store = loadStore();
  if (editingHeroId) {
    const idx = store.heroSlides.findIndex((h) => h.id === editingHeroId);
    if (idx !== -1) store.heroSlides[idx] = slideData;
    editingHeroId = null;
    showToast('แก้ไขแบนเนอร์แล้ว');
  } else {
    store.heroSlides.push(slideData);
    showToast('เพิ่มแบนเนอร์ใหม่แล้ว');
  }
  saveStore(store);
  renderAdminHero(document.getElementById('adminMainContent'));
}

function deleteHero(id) {
  if (!confirm('ลบแบนเนอร์นี้ใช่หรือไม่?')) return;
  store = loadStore();
  store.heroSlides = store.heroSlides.filter((h) => h.id !== id);
  saveStore(store);
  renderAdminHero(document.getElementById('adminMainContent'));
  showToast('ลบแบนเนอร์แล้ว');
}

/* ==================== 4. ORDERS MANAGEMENT ==================== */
function renderAdminOrders(main) {
  const filtered =
    adminOrderFilter === 'ทั้งหมด'
      ? store.orders
      : store.orders.filter((o) => o.status === adminOrderFilter);

  main.innerHTML = `
    <div class="admin-header-row">
      <h2>จัดการออเดอร์ลูกค้า (${filtered.length})</h2>
      <div class="style-tabs">
        ${['ทั้งหมด', 'รอดำเนินการ', 'กำลังปรุง', 'เสร็จสิ้น', 'ยกเลิก']
          .map(
            (st) =>
              `<button class="style-tab ${adminOrderFilter === st ? 'active' : ''}" onclick="adminOrderFilter='${st}'; renderAdminOrders(document.getElementById('adminMainContent'))">${st}</button>`
          )
          .join('')}
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>รหัส / เวลา</th>
              <th>ข้อมูลลูกค้า</th>
              <th>รายการอาหาร</th>
              <th>ยอดรวม</th>
              <th>สถานะ</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            ${
              filtered
                .map(
                  (o) => `
              <tr>
                <td><strong>${escapeHtml(o.id)}</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(o.createdAt)}</span></td>
                <td>
                  <strong>${escapeHtml(o.customerName)}</strong> (${escapeHtml(o.customerPhone)})<br/>
                  <span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(o.orderType)} • ${escapeHtml(o.location)}</span><br/>
                  <span style="font-size:11.5px;color:var(--text-muted);">หมายเหตุ: ${escapeHtml(o.note)}</span>
                </td>
                <td>
                  ${o.items.map((it) => `<div>• ${escapeHtml(it.name)} × ${it.qty}</div>`).join('')}
                </td>
                <td><strong style="color:#facc15;">฿${o.total.toLocaleString()}</strong></td>
                <td>
                  <select onchange="updateOrderStatus('${escapeAttr(o.id)}', this.value)" style="background:var(--bg-input);color:var(--text-primary);border:1px solid var(--border-color);padding:5px 8px;border-radius:6px;">
                    ${['รอดำเนินการ', 'กำลังปรุง', 'เสร็จสิ้น', 'ยกเลิก']
                      .map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`)
                      .join('')}
                  </select>
                </td>
                <td>
                  <button class="btn-danger btn-sm" onclick="deleteOrder('${escapeAttr(o.id)}')">ลบ</button>
                </td>
              </tr>`
                )
                .join('') || '<tr><td colspan="6" style="text-align:center;">ไม่มีรายการออเดอร์ในสถานะนี้</td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function updateOrderStatus(orderId, newStatus) {
  store = loadStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveStore(store);
    updatePendingBadge();
    showToast(`เปลี่ยนสถานะ ${orderId} เป็น "${newStatus}" แล้ว`);
  }
}

function deleteOrder(orderId) {
  if (!confirm(`ลบออเดอร์ ${orderId} ใช่หรือไม่?`)) return;
  store = loadStore();
  store.orders = store.orders.filter((o) => o.id !== orderId);
  saveStore(store);
  updatePendingBadge();
  renderAdminOrders(document.getElementById('adminMainContent'));
  showToast('ลบออเดอร์แล้ว');
}

/* ==================== 5. CATEGORIES MANAGEMENT ==================== */
function renderAdminCategories(main) {
  main.innerHTML = `
    <div class="admin-header-row">
      <h2>จัดการหมวดหมู่อาหาร</h2>
    </div>

    <div class="admin-card">
      <form onsubmit="addAdminCategory(event)" style="display:flex;gap:10px;max-width:460px;">
        <input type="text" id="newCategoryName" required placeholder="ชื่อหมวดหมู่ใหม่ เช่น ล็อบสเตอร์" style="flex:1;background:var(--bg-input);border:1px solid var(--border-color);color:var(--text-primary);padding:9px 12px;border-radius:8px;" />
        <button type="submit" class="btn-primary">เพิ่มหมวดหมู่</button>
      </form>
    </div>

    <div class="admin-card">
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        ${store.categories
          .map(
            (c) => `
          <div style="display:inline-flex;align-items:center;gap:8px;background:var(--bg-card-hover);border:1px solid var(--border-color);padding:7px 12px;border-radius:8px;">
            <span>${escapeHtml(c)}</span>
            <button class="btn-danger btn-sm" style="padding:2px 7px;" onclick="deleteAdminCategory('${escapeAttr(c)}')">×</button>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function addAdminCategory(event) {
  event.preventDefault();
  const name = document.getElementById('newCategoryName').value.trim();
  if (!name) return;
  store = loadStore();
  if (!store.categories.includes(name)) {
    store.categories.push(name);
    saveStore(store);
    showToast(`เพิ่มหมวดหมู่ "${name}" แล้ว`);
  }
  renderAdminCategories(document.getElementById('adminMainContent'));
}

function deleteAdminCategory(name) {
  store = loadStore();
  store.categories = store.categories.filter((c) => c !== name);
  saveStore(store);
  renderAdminCategories(document.getElementById('adminMainContent'));
  showToast(`ลบหมวดหมู่ "${name}" แล้ว`);
}

/* ==================== 6. SITE SETTINGS ==================== */
function renderAdminSettings(main) {
  const s = store.settings;
  main.innerHTML = `
    <div class="admin-header-row">
      <h2>ตั้งค่าเว็บไซต์และข้อมูลร้าน</h2>
    </div>

    <div class="admin-card">
      <form onsubmit="saveAdminSettings(event)">
        <div class="form-row-2">
          <div class="form-group">
            <label>ชื่อร้าน (โลโก้)</label>
            <input type="text" id="setSiteName" value="${escapeAttr(s.siteName)}" required />
          </div>
          <div class="form-group">
            <label>เบอร์โทรศัพท์</label>
            <input type="text" id="setPhone" value="${escapeAttr(s.phone)}" />
          </div>
        </div>
        <div class="form-group">
          <label>ข้อความแถบประกาศด้านบนสุด</label>
          <input type="text" id="setAnnouncement" value="${escapeAttr(s.announcement)}" />
        </div>
        <div class="form-group">
          <label>หัวข้อแนะนำร้านหน้าแรก</label>
          <input type="text" id="setIntroTitle" value="${escapeAttr(s.introTitle)}" />
        </div>
        <div class="form-group">
          <label>คำอธิบายร้านหน้าแรก</label>
          <textarea id="setIntroDesc" rows="3">${escapeHtml(s.introDesc)}</textarea>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>เวลาเปิด-ปิด</label>
            <input type="text" id="setHours" value="${escapeAttr(s.hours)}" />
          </div>
          <div class="form-group">
            <label>ที่อยู่ร้าน</label>
            <input type="text" id="setAddress" value="${escapeAttr(s.address)}" />
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:10px;">
          <button type="submit" class="btn-primary">บันทึกการตั้งค่า</button>
          <button type="button" class="btn-danger" onclick="handleResetDefaults()">รีเซ็ตข้อมูลทั้งหมดเป็นค่าเริ่มต้น</button>
        </div>
      </form>
    </div>
  `;
}

function saveAdminSettings(event) {
  event.preventDefault();
  store = loadStore();
  store.settings = {
    siteName: document.getElementById('setSiteName').value.trim(),
    phone: document.getElementById('setPhone').value.trim(),
    announcement: document.getElementById('setAnnouncement').value.trim(),
    introTitle: document.getElementById('setIntroTitle').value.trim(),
    introDesc: document.getElementById('setIntroDesc').value.trim(),
    hours: document.getElementById('setHours').value.trim(),
    address: document.getElementById('setAddress').value.trim(),
  };
  saveStore(store);
  showToast('บันทึกการตั้งค่าเว็บไซต์เรียบร้อยแล้ว');
}

function handleResetDefaults() {
  if (!confirm('ต้องการรีเซ็ตเมนู แบนเนอร์ และตั้งค่าทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?')) return;
  store = resetStoreToDefaults();
  renderAdminTab();
  showToast('รีเซ็ตข้อมูลเป็นค่าเริ่มต้นแล้ว');
}

/* ==================== UTILS ==================== */
function renderStatusPill(status) {
  const cls =
    status === 'รอดำเนินการ'
      ? 'status-pending'
      : status === 'กำลังปรุง'
      ? 'status-cooking'
      : status === 'เสร็จสิ้น'
      ? 'status-done'
      : 'status-cancel';
  return `<span class="status-pill ${cls}">${escapeHtml(status)}</span>`;
}

function handleImageUpload(event, targetInputId) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById(targetInputId).value = e.target.result;
    showToast('อัปโหลดรูปภาพพร้อมใช้งานแล้ว');
  };
  reader.readAsDataURL(file);
}
