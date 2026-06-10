const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const demoUsers = {
  pengguna: {
    username: 'pengguna',
    password: 'pengguna',
    role: 'user',
    name: 'Pengguna Crustoria',
    email: 'pengguna@crustoria.demo',
    label: 'Pengguna',
    avatar: 'assets/profile-user-icon.svg'
  },
  admin: {
    username: 'admin',
    password: 'admin',
    role: 'admin',
    name: 'Admin Crustoria',
    email: 'admin@crustoria.club',
    label: 'Admin Crustoria',
    avatar: 'assets/profile-admin-icon.svg'
  }
};

const pizzaMenu = [
  { id: 'appennina', name: 'Appennina', desc: 'Burrata, prosciutto crudo, basil, and fresh garden leaves.', price: 18.50, img: 'assets/thumb-appennina.png' },
  { id: 'pepperoni', name: 'Classic Pepperoni', desc: 'Double pepperoni, mozzarella, and house tomato sauce.', price: 16.90, img: 'assets/thumb-pepperoni.png' },
  { id: 'sicilian', name: 'Sicilian', desc: 'Anchovies, black olives, capers, and salted oregano.', price: 15.50, img: 'assets/thumb-sicilian.png' },
  { id: 'shrimp', name: 'Shrimp & Tomato', desc: 'Marinated shrimp, cherry tomatoes, and bright pesto.', price: 19.20, img: 'assets/thumb-shrimp.png' },
  { id: 'truffle', name: 'Truffle Mushroom', desc: 'Earthy truffles with wild mushroom medley and fontina.', price: 21.00, img: 'assets/thumb-truffle.png' },
  { id: 'country', name: 'Country Style', desc: 'Rustic meatballs, bell peppers, caramelized onion, oregano.', price: 17.80, img: 'assets/thumb-country.png' }
];

const drinkMenu = [
  { id: 'prosecco', name: 'Vintage Prosecco', desc: 'Elegant flute with crisp, cold bubbles and fine perlage.', price: 12.99, img: 'assets/thumb-prosecco.png' },
  { id: 'negroni', name: 'Classic Negroni', desc: 'Vibrant red cocktail served with orange peel and aromatic bitters.', price: 15.99, img: 'assets/thumb-negroni.png' },
  { id: 'wine', name: "Château de L'Amour", desc: '2018 Cabernet Sauvignon with dark berries and velvet finish.', price: 28.00, img: 'assets/thumb-wine.png' },
  { id: 'aranciata', name: 'Aranciata Rossa', desc: 'Sparkling blood orange soda served chilled with rosemary.', price: 7.99, img: 'assets/thumb-aranciata.png' },
  { id: 'limonata', name: 'Limonata di Amalfi', desc: 'Classic sparkling lemon infusion with fresh citrus aroma.', price: 7.99, img: 'assets/thumb-limonata.png' },
  { id: 'espresso', name: 'Italian Espresso Martini', desc: 'Rich crema and dark roast espresso shaken into a smooth martini.', price: 14.99, img: 'assets/thumb-espresso.png' }
];


const adminSalesDatasets = {
  today: [18, 24, 21, 29, 26, 31],
  week: [64, 72, 58, 83, 79, 91],
  month: [210, 260, 245, 288, 310, 342]
};

const adminOrders = [
  { id: '#CR-1402', customer: 'Nadya Putri', meta: 'Delivery • 19:10', items: '2x Classic Pepperoni, 1x Vintage Prosecco', status: 'Processing', total: '84.50 BYN' },
  { id: '#CR-1401', customer: 'Fajar Pratama', meta: 'Dine in • Table 04', items: 'Appennina, Limonata di Amalfi', status: 'Completed', total: '52.00 BYN' },
  { id: '#CR-1399', customer: 'Rina Amelia', meta: 'Pickup • 18:45', items: 'Shrimp & Tomato, Aranciata Rossa', status: 'Pending', total: '67.25 BYN' },
  { id: '#CR-1398', customer: 'Bagas Wicaksono', meta: 'Reservation • 20:00', items: 'Custom Pizza Table', status: 'Reserved', total: '112.40 BYN' }
];

const adminReservations = [
  { guest: 'Mira & Friends', schedule: 'Tonight • 19:30', detail: '6 guests • Custom pizza workshop', status: 'Confirmed' },
  { guest: 'Aldo Saputra', schedule: 'Tomorrow • 18:45', detail: '2 guests • Anniversary dinner', status: 'VIP' },
  { guest: 'Diana Group', schedule: 'Friday • 20:15', detail: '8 guests • Chef-guided tasting', status: 'Pending' }
];

const adminInventory = [
  { name: 'Fior di Latte', note: 'Needs reorder before tomorrow noon', stock: 34 },
  { name: 'Fresh Basil', note: 'Healthy stock for next 2 days', stock: 72 },
  { name: 'Truffle Cream', note: 'Limited stock, reserve for premium menu', stock: 18 }
];

let currentUser = null;
let currentPage = 'signin';
let currentCategory = 'pizza';
let cart = [];

function money(value) {
  return `${Number(value).toFixed(2)} BYN`;
}

function showToast(message) {
  const stack = $('#toastStack');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
    setTimeout(() => toast.remove(), 250);
  }, 2500);
}

function setActiveButtons(page) {
  $$('[data-page]').forEach((button) => button.classList.toggle('active', button.dataset.page === page));
}

function goTo(page) {
  if (page === 'signin') {
    $('#siteHeader').hidden = true;
    $('#mainContent').hidden = true;
    $('#siteFooter').hidden = true;
    $('#bottomNav').hidden = true;
  }

  if (!currentUser && page !== 'signin') {
    showToast('Login dulu untuk membuka halaman Crustoria.');
    page = 'signin';
  }

  $$('.view').forEach((view) => view.classList.remove('is-active'));
  const selected = $(`#${page}`);
  if (selected) selected.classList.add('is-active');
  currentPage = page;
  setActiveButtons(page);
  if (currentUser) $('#siteFooter').hidden = page === 'admin';
  closeMobileDrawer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bootLoggedInUI() {
  $('#siteHeader').hidden = false;
  $('#mainContent').hidden = false;
  $('#siteFooter').hidden = currentUser.role === 'admin';
  $('#bottomNav').hidden = false;
  $('#profileButton').textContent = currentUser.label;
  $('#profileButton').dataset.page = currentUser.role === 'admin' ? 'admin' : 'profile';
  renderProfile();
  renderMenu(currentCategory);
  renderCart();
  goTo(currentUser.role === 'admin' ? 'admin' : 'home');
  if (currentUser.role === 'admin') renderAdminDashboard();
}

function handleLogin(event) {
  event.preventDefault();
  const username = $('#loginUsername').value.trim().toLowerCase();
  const password = $('#loginPassword').value.trim().toLowerCase();
  const user = demoUsers[username];

  if (!user || user.password !== password) {
    showToast('Username atau password salah. Pakai: pengguna/pengguna atau admin/admin.');
    return;
  }

  currentUser = { ...user };
  currentUser.avatar = currentUser.role === 'admin' ? 'assets/profile-admin-icon.svg' : 'assets/profile-user-icon.svg';
  localStorage.setItem('crustoriaUser', JSON.stringify(currentUser));
  showToast(`Selamat datang, ${currentUser.label}!`);
  bootLoggedInUI();
}

function logout() {
  currentUser = null;
  localStorage.removeItem('crustoriaUser');
  $('#siteHeader').hidden = true;
  $('#mainContent').hidden = true;
  $('#siteFooter').hidden = true;
  $('#bottomNav').hidden = true;
  $$('.view').forEach((view) => view.classList.remove('is-active'));
  $('#signin').classList.add('is-active');
  $('#siteHeader').hidden = true;
  $('#mainContent').hidden = true;
  $('#siteFooter').hidden = true;
  $('#bottomNav').hidden = true;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast('Kamu sudah logout.');
}

function renderMenu(category = 'pizza') {
  currentCategory = category;
  const grid = $('#menuGrid');
  const data = category === 'pizza' ? pizzaMenu : drinkMenu;
  const title = category === 'pizza' ? 'Our Sourdough Menu' : 'Our Artisanal Drinks';
  const intro = category === 'pizza'
    ? 'Each crust is cold-fermented for 72 hours, resulting in a complex flavor and airy texture that defines the Crustoria experience.'
    : 'A curated selection of premium Italian beverages, cocktails, and sparkling refreshments to complement your meal.';

  $('#menuTitle').textContent = title;
  $('#menuIntro').textContent = intro;

  $$('.menu-tab').forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  grid.innerHTML = data.map((item) => `
    <article class="product-card ${category === 'drink' ? 'product-card--drink' : 'product-card--pizza'}" data-product-card="${item.name.toLowerCase()}">
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      ${category === 'pizza' ? `<div class="size-selector" aria-label="Choose pizza size"><button>S</button><button class="selected">M</button><button>L</button></div>` : ''}
      <div class="price"><small>${category === 'pizza' ? 'From' : 'Price'}</small>${money(item.price)}</div>
      <button class="primary" data-add="${item.name}">Add to cart</button>
    </article>
  `).join('');
}

function findProduct(name) {
  return [...pizzaMenu, ...drinkMenu].find((item) => item.name === name || item.id === name);
}

function addToCart(productName) {
  const item = findProduct(productName);
  if (!item) return;
  const existing = cart.find((cartItem) => cartItem.id === item.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
  showToast(`${item.name} masuk ke cart.`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  renderCart();
  showToast('Item dihapus dari cart.');
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  $('#cartCount').textContent = count;
  $('#subtotalText').textContent = money(subtotal);
  $('#totalText').textContent = money(subtotal ? subtotal + 7 : 0);
  $('#drawerTotal').textContent = money(subtotal ? subtotal + 7 : 0);

  const empty = `<p class="muted">Cart masih kosong. Pilih menu dulu ya.</p>`;
  const html = cart.length ? cart.map((item) => `
    <article class="summary-item">
      <img src="${item.img}" alt="${item.name}">
      <div><h4>${item.name}</h4><small>${item.qty} item • ${money(item.price)}</small><button data-remove-cart="${item.id}">Remove</button></div>
      <strong class="price-small">${money(item.qty * item.price)}</strong>
    </article>
  `).join('') : empty;

  $('#summaryItems').innerHTML = html;
  $('#cartDrawerItems').innerHTML = html;
}

function placeOrder() {
  const form = $('#checkoutForm');
  if (!cart.length) {
    showToast('Cart kosong. Tambahkan pizza atau minuman dulu.');
    goTo('menu');
    return;
  }
  if (!form.reportValidity()) return;
  const orderName = $('#checkoutName').value || currentUser?.name || 'Customer';
  const order = cart.map((item) => `${item.qty}x ${item.name}`).join(', ');
  addOrderHistory(orderName, order, cart.reduce((sum, item) => sum + item.qty * item.price, 0) + 7);
  cart = [];
  renderCart();
  showToast(`Order berhasil dibuat untuk ${orderName}.`);
  goTo('profile');
}

function addOrderHistory(name, order, total) {
  const history = JSON.parse(localStorage.getItem('crustoriaHistory') || '[]');
  history.unshift({ date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), order, total });
  localStorage.setItem('crustoriaHistory', JSON.stringify(history.slice(0, 6)));
  renderOrderHistory();
}

function renderOrderHistory() {
  const seeded = [
    { date: 'Oct 24, 2024', time: '19:45 PM', order: 'Appennina Pizza, Vintage Prosecco', total: 84.50 },
    { date: 'Oct 12, 2024', time: '20:15 PM', order: 'Truffle Regina, San Pellegrino', total: 52.00 },
    { date: 'Sep 28, 2024', time: '12:30 PM', order: 'Margherita Superiore, Burrata Salad', total: 67.25 },
    { date: 'Sep 05, 2024', time: '21:00 PM', order: 'Calzone Artisanal, Chianti Classico', total: 112.40 }
  ];
  const saved = JSON.parse(localStorage.getItem('crustoriaHistory') || '[]');
  const history = [...saved, ...seeded].slice(0, 6);
  $('#orderHistory').innerHTML = history.map((item, index) => `
    <article class="order-row">
      <div><strong>${item.date}</strong><small>${item.time} • #CR-${92841 + index}</small></div>
      <div>${item.order}<small>${index % 2 ? 'Standard Selection' : '+ Curated Items'}</small></div>
      <div class="price-small">${money(item.total)}</div>
    </article>
  `).join('');
}



function renderAdminChart(period = 'today') {
  const chart = $('#adminChart');
  if (!chart) return;
  const labels = period === 'today' ? ['2 PM','4 PM','6 PM','8 PM','9 PM','10 PM'] : period === 'week' ? ['Mon','Tue','Wed','Thu','Fri','Sat'] : ['W1','W2','W3','W4','W5','W6'];
  const values = adminSalesDatasets[period];
  const max = Math.max(...values);
  chart.innerHTML = values.map((value, index) => `
    <div class="admin-bar-group">
      <div class="admin-bar-track"><div class="admin-bar" style="height:${(value / max) * 100}%"></div></div>
      <span>${labels[index]}</span>
      <strong>${value}</strong>
    </div>
  `).join('');
  const summary = $('#adminChartSummary');
  if (summary) {
    summary.textContent = period === 'today'
      ? 'Average 26 orders / hour'
      : period === 'week'
        ? 'Best day: Saturday with 91 orders'
        : 'Growth trend: +18% vs previous month';
  }
  $$('.admin-filter-group button').forEach((button) => button.classList.toggle('is-active', button.dataset.adminPeriod === period));
}

function renderAdminOrders() {
  const body = $('#adminOrdersTableBody');
  if (!body) return;
  body.innerHTML = adminOrders.map((order) => `
    <tr>
      <td><strong>${order.id}</strong><small>${order.meta}</small></td>
      <td>${order.customer}</td>
      <td>${order.items}</td>
      <td><span class="admin-status ${order.status.toLowerCase()}">${order.status}</span></td>
      <td><strong>${order.total}</strong></td>
    </tr>
  `).join('');
}

function renderAdminReservations() {
  const list = $('#adminReservationList');
  if (!list) return;
  list.innerHTML = adminReservations.map((item) => `
    <article class="admin-reservation-item">
      <header><strong>${item.guest}</strong><small>${item.status}</small></header>
      <div>${item.schedule}</div>
      <small>${item.detail}</small>
    </article>
  `).join('');
}

function renderAdminInventory() {
  const list = $('#adminInventoryList');
  if (!list) return;
  list.innerHTML = adminInventory.map((item) => `
    <article class="admin-inventory-item">
      <header><strong>${item.name}</strong><small>${item.stock}% ready</small></header>
      <small>${item.note}</small>
      <div class="inventory-meter"><span style="width:${item.stock}%"></span></div>
    </article>
  `).join('');
}

function renderAdminDashboard() {
  renderAdminChart('today');
  renderAdminOrders();
  renderAdminReservations();
  renderAdminInventory();
}

function flashPanel(selector) {
  const panel = $(selector);
  if (!panel) return;
  panel.classList.remove('flash');
  void panel.offsetWidth;
  panel.classList.add('flash');
}

function renderProfile() {
  if (!currentUser) return;
  $('#profileName').textContent = currentUser.name;
  $('#profileEmail').textContent = currentUser.email;
  const presetAvatar = currentUser.role === 'admin' ? 'assets/profile-admin-icon.svg' : 'assets/profile-user-icon.svg';
  currentUser.avatar = presetAvatar;
  $('#profileAvatar').src = presetAvatar;
  $('#memberSince').textContent = currentUser.role === 'admin' ? 'Administrator Access' : 'Established Member Since 2022';
  const isAdmin = currentUser.role === 'admin';
  $('#profile').classList.toggle('admin-mode', isAdmin);
  $('#userProfileContent').hidden = isAdmin;
  $('#adminProfileContent').hidden = !isAdmin;
  renderOrderHistory();
  if (isAdmin) renderAdminDashboard();
}

function handleAvatarUpload(event) {
  showToast('Foto profil dikunci untuk demo ini.');
  return;

  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Pilih file gambar untuk foto profil.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const imageUrl = reader.result;
    $('#profileAvatar').src = imageUrl;
    if (currentUser) {
      currentUser.avatar = imageUrl;
      localStorage.setItem('crustoriaUser', JSON.stringify(currentUser));
    }
    showToast('Foto profil berhasil diperbarui.');
  };
  reader.readAsDataURL(file);
}

function openSearch() {
  $('#searchModal').hidden = false;
  $('#searchInput').value = '';
  renderSearchResults('');
  setTimeout(() => $('#searchInput').focus(), 60);
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const staticResults = [
    { title: 'Custom Pizza Reservation', desc: 'Reserve a table and build your own pizza.', page: 'craft' },
    { title: 'Location', desc: 'Find our Malang atelier.', page: 'location' },
    { title: 'About Us', desc: 'Read the soul of the flame.', page: 'about' },
    { title: 'Checkout', desc: 'Review your order and payment.', page: 'checkout' }
  ];
  const productResults = [...pizzaMenu, ...drinkMenu].map((item) => ({ title: item.name, desc: item.desc, page: 'menu' }));
  const results = [...productResults, ...staticResults].filter((item) => !q || `${item.title} ${item.desc}`.toLowerCase().includes(q));

  $('#searchResults').innerHTML = results.length ? results.slice(0, 8).map((item) => `
    <article class="search-result">
      <div><strong>${item.title}</strong><p class="muted">${item.desc}</p></div>
      <button data-search-page="${item.page}" data-search-title="${item.title}">Open</button>
    </article>
  `).join('') : '<p class="muted">Tidak ada hasil. Coba cari “pizza”, “drink”, atau “reservation”.</p>';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

function openCart() {
  renderCart();
  $('#cartDrawer').hidden = false;
}

function openMobileDrawer() {
  $('#mobileDrawer').hidden = false;
}

function closeMobileDrawer() {
  $('#mobileDrawer').hidden = true;
}


function initAdminEvents() {
  document.addEventListener('click', (event) => {
    const periodButton = event.target.closest('[data-admin-period]');
    if (periodButton) {
      renderAdminChart(periodButton.dataset.adminPeriod);
      return;
    }

    const chip = event.target.closest('[data-admin-scroll]');
    if (chip) {
      $$('.admin-chip').forEach((button) => button.classList.remove('is-active'));
      chip.classList.add('is-active');
      const target = $(chip.dataset.adminScroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (event.target.closest('#adminRefreshMenu')) {
      const total = $('#adminTotalOrders');
      if (total) total.textContent = String(Number(total.textContent || 0) + 2);
      const revenue = $('#adminRevenueValue');
      if (revenue) revenue.textContent = '4,960 BYN';
      renderAdminChart('week');
      showToast('Menu data refreshed successfully.');
      return;
    }

    if (event.target.closest('#adminExportReport')) {
      const report = ['Crustoria Daily Report','Orders: 128','Revenue: 4,820 BYN','Reservations: 18'].join('\n');
      const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'crustoria-daily-report.txt';
      link.click();
      URL.revokeObjectURL(link.href);
      showToast('Daily report exported.');
      return;
    }

    if (event.target.closest('#adminOpenOrders') || event.target.closest('#adminViewAllOrders')) {
      $('#adminOrdersPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      flashPanel('#adminOrdersPanel');
      showToast('Order queue opened.');
      return;
    }

    if (event.target.closest('#adminCheckStock')) {
      $('#adminInventoryPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      flashPanel('#adminInventoryPanel');
      const stock = $('#adminStockValue');
      if (stock) stock.textContent = '02';
      showToast('Inventory status checked.');
      return;
    }

    if (event.target.closest('#adminLogoutBtn')) {
      logout();
      return;
    }
  });
}

function initEvents() {
  $('#loginForm').addEventListener('submit', handleLogin);
  $('#logoutBtn').addEventListener('click', logout);
  $('#togglePassword').addEventListener('click', () => {
    const input = $('#loginPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
    $('#togglePassword').textContent = input.type === 'password' ? 'Show' : 'Hide';
  });

  $$('[data-fill-login]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.fillLogin;
      $('#loginUsername').value = value;
      $('#loginPassword').value = value;
      showToast(`Akun ${value} sudah diisi.`);
    });
  });

  document.addEventListener('click', (event) => {
    const pageButton = event.target.closest('[data-page]');
    if (pageButton) {
      const modalId = pageButton.dataset.closeModal;
      if (modalId) closeModal(modalId);
      let targetPage = pageButton.dataset.page;
      if (currentUser?.role === 'admin' && targetPage === 'profile') targetPage = 'admin';
      goTo(targetPage);
      if (targetPage === 'admin') renderAdminDashboard();
      return;
    }

    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addToCart(addButton.dataset.add);
      return;
    }

    const removeButton = event.target.closest('[data-remove-cart]');
    if (removeButton) {
      removeFromCart(removeButton.dataset.removeCart);
      return;
    }

    const toastButton = event.target.closest('[data-toast]');
    if (toastButton) {
      showToast(toastButton.dataset.toast);
      return;
    }

    const modalClose = event.target.closest('[data-close-modal]');
    if (modalClose) {
      closeModal(modalClose.dataset.closeModal);
      return;
    }

    const searchPage = event.target.closest('[data-search-page]');
    if (searchPage) {
      closeModal('searchModal');
      goTo(searchPage.dataset.searchPage);
      if (searchPage.dataset.searchPage === 'menu') {
        const item = findProduct(searchPage.dataset.searchTitle);
        if (item) renderMenu(pizzaMenu.includes(item) ? 'pizza' : 'drink');
      }
    }

    const scrollButton = event.target.closest('[data-scroll]');
    if (scrollButton) {
      const target = $(scrollButton.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  $$('.menu-tab').forEach((tab) => tab.addEventListener('click', () => renderMenu(tab.dataset.category)));
  $('#openSearch').addEventListener('click', openSearch);
  $('#openCart').addEventListener('click', openCart);
  $('#openMobileMenu').addEventListener('click', openMobileDrawer);
  $('#closeMobileMenu').addEventListener('click', closeMobileDrawer);
  $('#placeOrder').addEventListener('click', placeOrder);
  $('#exploreCollection').addEventListener('click', () => showToast('Full collection sudah tampil di halaman menu.'));
  $('#openGallery').addEventListener('click', () => showToast('Gallery preview diperluas di section ini.'));
  $('#filterOrders').addEventListener('click', () => showToast('Filter chronology aktif.'));
  $('#exportOrders').addEventListener('click', () => showToast('Order chronology berhasil diekspor.'));
  $('#accountManagement').addEventListener('click', () => showToast('Account management demo opened.'));
  $('#editAvatar').addEventListener('click', () => $('#avatarInput').click());
  $('#avatarInput').addEventListener('change', handleAvatarUpload);
  $('#searchInput').addEventListener('input', (event) => renderSearchResults(event.target.value));

  const refreshMenuBtn = $('#adminRefreshMenu');
  if (refreshMenuBtn) {
    refreshMenuBtn.addEventListener('click', () => {
      $('#adminTotalOrders').textContent = String(Number($('#adminTotalOrders').textContent) + 2);
      $('#adminRevenueValue').textContent = '4,960 BYN';
      renderAdminChart('week');
      showToast('Menu data refreshed successfully.');
    });
  }

  const exportReportBtn = $('#adminExportReport');
  if (exportReportBtn) {
    exportReportBtn.addEventListener('click', () => {
      const report = ['Crustoria Daily Report','Orders: 128','Revenue: 4,820 BYN','Reservations: 18'].join('\n');
      const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'crustoria-daily-report.txt';
      link.click();
      URL.revokeObjectURL(link.href);
      showToast('Daily report exported.');
    });
  }

  const openOrdersBtn = $('#adminOpenOrders');
  if (openOrdersBtn) {
    openOrdersBtn.addEventListener('click', () => {
      document.querySelector('#adminOrdersPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      flashPanel('#adminOrdersPanel');
      showToast('Order queue opened.');
    });
  }

  const checkStockBtn = $('#adminCheckStock');
  if (checkStockBtn) {
    checkStockBtn.addEventListener('click', () => {
      document.querySelector('#adminInventoryPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      flashPanel('#adminInventoryPanel');
      $('#adminStockValue').textContent = '02';
      showToast('Inventory status checked.');
    });
  }

  const viewAllOrdersBtn = $('#adminViewAllOrders');
  if (viewAllOrdersBtn) {
    viewAllOrdersBtn.addEventListener('click', () => {
      flashPanel('#adminOrdersPanel');
      showToast('Displaying the latest order queue.');
    });
  }

  $$('.admin-filter-group button').forEach((button) => {
    button.addEventListener('click', () => renderAdminChart(button.dataset.adminPeriod));
  });

  $$('.admin-chip').forEach((button) => {
    button.addEventListener('click', () => {
      $$('.admin-chip').forEach((chip) => chip.classList.remove('is-active'));
      button.classList.add('is-active');
      const target = $(button.dataset.adminScroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $('#reserveForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    showToast('Reservation custom pizza berhasil dikirim.');
    goTo('profile');
  });

  initAdminEvents();

  $('#newsletterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    showToast('Terima kasih, email kamu sudah masuk newsletter.');
  });

  document.addEventListener('change', (event) => {
    const payment = event.target.closest('input[name="payment"]');
    if (payment) {
      $$('.payment-option').forEach((label) => label.classList.toggle('selected', label.contains(payment)));
      showToast(`Payment method: ${payment.value}`);
    }
  });

  document.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-choice-group] button');
    if (choice) {
      const group = choice.closest('[data-choice-group]');
      $$('button', group).forEach((button) => button.classList.remove('selected'));
      choice.classList.add('selected');
    }

    const size = event.target.closest('.size-selector button');
    if (size) {
      const group = size.closest('.size-selector');
      $$('button', group).forEach((button) => button.classList.remove('selected'));
      size.classList.add('selected');
    }
  });

  $$('.modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) modal.hidden = true;
    });
  });
}

function init() {
  initEvents();
  const savedUser = localStorage.getItem('crustoriaUser');
  if (savedUser) {
    try {
      const parsedUser = JSON.parse(savedUser);
      currentUser = demoUsers[parsedUser.username] ? { ...demoUsers[parsedUser.username], ...parsedUser } : parsedUser;
      currentUser.avatar = currentUser.role === 'admin' ? 'assets/profile-admin-icon.svg' : 'assets/profile-user-icon.svg';
      localStorage.setItem('crustoriaUser', JSON.stringify(currentUser));
      bootLoggedInUI();
    } catch {
      localStorage.removeItem('crustoriaUser');
    }
  }
}

init();
