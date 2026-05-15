const products = [
  {
    id: 1,
    name: 'Pink Glaze',
    badge: 'Best Seller',
    length: 'Medium',
    shape: 'Almond',
    style: 'Glazed',
    color: 'Pink',
    finish: 'Glossy',
    price: 18.99,
    oldPrice: 22.99,
    rating: 4.9,
    reviews: 328,
    pieces: '24 pcs',
    description: 'A soft pink glazed press-on set with luminous shine and a clean feminine look. Ideal for daily wear, gifting, and soft-glam product styling.',
    productImage: 'assets/images/pink-glaze-product.png',
    modelImage: 'assets/images/pink-glaze-model.png'
  },
  {
    id: 2,
    name: 'French Cloud',
    badge: 'New',
    length: 'Medium',
    shape: 'Square',
    style: 'French',
    color: 'White',
    finish: 'Glossy',
    price: 19.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 214,
    pieces: '24 pcs',
    description: 'A soft pink base with clean white tips. Perfect for classic wear, bridal styling, clean-girl aesthetics, and premium beauty storefronts.',
    productImage: 'assets/images/french-cloud-product.png',
    modelImage: 'assets/images/french-cloud-model.png'
  },
  {
    id: 3,
    name: 'Wine Cat Eye',
    badge: 'Party Pick',
    length: 'Long',
    shape: 'Almond',
    style: 'Cat Eye',
    color: 'Red',
    finish: 'Metallic',
    price: 21.99,
    oldPrice: 25.99,
    rating: 4.8,
    reviews: 186,
    pieces: '24 pcs',
    description: 'A deep wine-red reflective manicure style with an editorial luxury feel. Great for party, date night, autumn and winter collections.',
    productImage: 'assets/images/wine-cat-eye-product.png',
    modelImage: 'assets/images/wine-cat-eye-model.png'
  },
  {
    id: 4,
    name: 'Nude Everyday',
    badge: 'Everyday',
    length: 'Short',
    shape: 'Oval',
    style: 'Solid',
    color: 'Nude',
    finish: 'Glossy',
    price: 16.99,
    oldPrice: null,
    rating: 4.7,
    reviews: 421,
    pieces: '24 pcs',
    description: 'A clean nude short-wear set designed for daily styling, office looks, and minimal beauty catalogs.',
    productImage: 'assets/images/nude-product.png',
    modelImage: 'assets/images/nude-model.png'
  },
  {
    id: 5,
    name: 'Silver Spark',
    badge: 'Glam',
    length: 'Long',
    shape: 'Almond',
    style: 'Glitter',
    color: 'Silver',
    finish: 'Sparkle',
    price: 22.99,
    oldPrice: 27.99,
    rating: 4.9,
    reviews: 118,
    pieces: '24 pcs',
    description: 'A silver glitter set with high-shine sparkle, ideal for holiday edits, party looks, and glamorous catalog visuals.',
    productImage: 'assets/images/silver-glitter-product.png',
    modelImage: 'assets/images/silver-glitter-model.png'
  },
  {
    id: 6,
    name: 'Pearl Veil',
    badge: 'Bridal',
    length: 'Medium',
    shape: 'Almond',
    style: 'Pearl',
    color: 'White',
    finish: 'Iridescent',
    price: 23.99,
    oldPrice: null,
    rating: 4.9,
    reviews: 96,
    pieces: '24 pcs',
    description: 'An opalescent pearl finish with gentle iridescence. Perfect for bridal, occasion wear, and premium gift sets.',
    productImage: 'assets/images/pearl-product.png',
    modelImage: 'assets/images/pearl-model.png'
  },
  {
    id: 7,
    name: 'Black Metal Edge',
    badge: 'Bold',
    length: 'Long',
    shape: 'Coffin',
    style: 'Chrome',
    color: 'Black',
    finish: 'Metallic',
    price: 24.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 142,
    pieces: '24 pcs',
    description: 'A bold black set with metallic rose-tipped detail, designed for edgy fashion editorials and statement wear.',
    productImage: 'assets/images/black-metal-product.png',
    modelImage: 'assets/images/black-metal-model.png'
  }
];

const filterOptions = {
  shape: ['All', 'Almond', 'Square', 'Oval', 'Coffin'],
  length: ['All', 'Short', 'Medium', 'Long'],
  style: ['All', 'Glazed', 'French', 'Cat Eye', 'Solid', 'Glitter', 'Pearl', 'Chrome'],
  color: ['All', 'Pink', 'White', 'Red', 'Nude', 'Silver', 'Black']
};

const state = {
  search: '',
  sort: 'featured',
  filters: {
    shape: 'All',
    length: 'All',
    style: 'All',
    color: 'All'
  }
};

const els = {
  grid: document.getElementById('productGrid'),
  resultsCount: document.getElementById('resultsCount'),
  activeTags: document.getElementById('activeTags'),
  emptyState: document.getElementById('emptyState'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),
  emptyClearBtn: document.getElementById('emptyClearBtn'),
  overlay: document.getElementById('overlay'),
  modal: document.getElementById('productModal'),
  modalBody: document.getElementById('modalBody'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  filterDrawer: document.getElementById('filterDrawer'),
  drawerContent: document.getElementById('drawerContent'),
  openFiltersBtn: document.getElementById('openFiltersBtn'),
  openFilterTop: document.getElementById('openFilterTop'),
  closeDrawerBtn: document.getElementById('closeDrawerBtn'),
  filtersPanel: document.getElementById('filtersPanel')
};

function createChipGroup(containerId, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  filterOptions[type].forEach(option => {
    const button = document.createElement('button');
    button.className = `chip ${state.filters[type] === option ? 'active' : ''}`;
    button.textContent = option;
    button.addEventListener('click', () => {
      state.filters[type] = option;
      renderFilters();
      renderProducts();
    });
    container.appendChild(button);
  });
}

function renderFilters() {
  createChipGroup('shapeChips', 'shape');
  createChipGroup('lengthChips', 'length');
  createChipGroup('styleChips', 'style');
  createChipGroup('colorChips', 'color');
  if (window.innerWidth <= 760) {
    els.drawerContent.innerHTML = els.filtersPanel.innerHTML;
    bindDrawerChips();
  }
  renderActiveTags();
}

function bindDrawerChips() {
  const map = [
    ['shape', '.filter-group:nth-child(2) .chip'],
    ['length', '.filter-group:nth-child(3) .chip'],
    ['style', '.filter-group:nth-child(4) .chip'],
    ['color', '.filter-group:nth-child(5) .chip']
  ];
  map.forEach(([type, selector]) => {
    els.drawerContent.querySelectorAll(selector).forEach(btn => {
      btn.addEventListener('click', () => {
        state.filters[type] = btn.textContent;
        renderFilters();
        renderProducts();
      });
    });
  });
  const clearBtn = els.drawerContent.querySelector('.text-btn');
  if (clearBtn) clearBtn.addEventListener('click', clearAllFilters);
}

function getFilteredProducts() {
  let filtered = products.filter(product => {
    const searchBase = `${product.name} ${product.shape} ${product.length} ${product.style} ${product.color} ${product.finish}`.toLowerCase();
    const matchesSearch = searchBase.includes(state.search.toLowerCase());
    const matchesShape = state.filters.shape === 'All' || product.shape === state.filters.shape;
    const matchesLength = state.filters.length === 'All' || product.length === state.filters.length;
    const matchesStyle = state.filters.style === 'All' || product.style === state.filters.style;
    const matchesColor = state.filters.color === 'All' || product.color === state.filters.color;
    return matchesSearch && matchesShape && matchesLength && matchesStyle && matchesColor;
  });

  switch (state.sort) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }
  return filtered;
}

function renderActiveTags() {
  const tags = [];
  if (state.search.trim()) tags.push(`Search: ${state.search}`);
  Object.entries(state.filters).forEach(([key, value]) => {
    if (value !== 'All') tags.push(`${capitalize(key)}: ${value}`);
  });
  els.activeTags.innerHTML = tags.map(tag => `<span class="tag">${tag}</span>`).join('');
}

function renderProducts() {
  const filtered = getFilteredProducts();
  els.resultsCount.textContent = filtered.length;

  if (!filtered.length) {
    els.grid.innerHTML = '';
    els.emptyState.classList.remove('hidden');
    return;
  }

  els.emptyState.classList.add('hidden');
  els.grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.productImage}" alt="${product.name} press-on nails product image" loading="lazy" />
        <div class="badge-row">
          <span class="badge">${product.badge}</span>
          <span class="wearing-pill">Model effect included</span>
        </div>
      </div>
      <div class="product-content">
        <div class="product-title-row">
          <div>
            <h3>${product.name}</h3>
            <div class="product-meta">${product.length} · ${product.shape} · ${product.finish}</div>
          </div>
          <div class="product-price">
            <strong>$${product.price.toFixed(2)}</strong>
            ${product.oldPrice ? `<span>$${product.oldPrice.toFixed(2)}</span>` : ''}
          </div>
        </div>
        <div class="product-bottom">
          <span class="rating">★ ${product.rating} (${product.reviews})</span>
          <span class="tag">${product.pieces}</span>
        </div>
        <div class="product-actions">
          <button class="secondary-btn quick-view-btn" data-id="${product.id}">Quick View</button>
          <button class="primary-btn">Add to Bag</button>
        </div>
      </div>
    </article>
  `).join('');

  els.grid.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(Number(btn.dataset.id)));
  });
}

function openModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  els.modalBody.innerHTML = `
    <div class="modal-gallery">
      <img src="${product.productImage}" alt="${product.name} product image" />
      <img src="${product.modelImage}" alt="${product.name} wearing effect on model hand" />
    </div>
    <div class="modal-info">
      <div class="modal-topline">
        <span class="badge">${product.badge}</span>
        <span class="tag">Model wearing effect</span>
      </div>
      <div class="modal-title-row">
        <div>
          <h3>${product.name}</h3>
          <p class="rating">★ ${product.rating} · ${product.reviews} reviews</p>
        </div>
        <div class="modal-price">
          <strong>$${product.price.toFixed(2)}</strong>
          ${product.oldPrice ? `<span>$${product.oldPrice.toFixed(2)}</span>` : ''}
        </div>
      </div>
      <p class="modal-desc">${product.description}</p>
      <div class="modal-grid">
        <div class="modal-spec"><span>Shape</span><strong>${product.shape}</strong></div>
        <div class="modal-spec"><span>Length</span><strong>${product.length}</strong></div>
        <div class="modal-spec"><span>Style</span><strong>${product.style}</strong></div>
        <div class="modal-spec"><span>Color</span><strong>${product.color}</strong></div>
        <div class="modal-spec"><span>Finish</span><strong>${product.finish}</strong></div>
        <div class="modal-spec"><span>Set Includes</span><strong>${product.pieces}</strong></div>
      </div>
      <div class="kit-box">
        <h4>Kit includes</h4>
        <ul>
          <li>24 press-on nails in assorted sizes</li>
          <li>Nail glue or adhesive tabs</li>
          <li>Mini file, cuticle stick, alcohol pad</li>
          <li>Product image + model wearing effect ready for e-commerce use</li>
        </ul>
      </div>
      <div class="quick-actions">
        <button class="primary-btn">Add to Bag</button>
        <button class="secondary-btn" id="switchToModelBtn">Focus on Wearing Effect</button>
      </div>
    </div>
  `;

  els.overlay.classList.remove('hidden');
  els.modal.classList.remove('hidden');
  els.modal.setAttribute('aria-hidden', 'false');

  const switchBtn = document.getElementById('switchToModelBtn');
  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      const secondImage = els.modalBody.querySelectorAll('.modal-gallery img')[1];
      if (secondImage) secondImage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
}

function closeModal() {
  els.overlay.classList.add('hidden');
  els.modal.classList.add('hidden');
  els.filterDrawer.classList.add('hidden');
  els.modal.setAttribute('aria-hidden', 'true');
}

function openDrawer() {
  renderFilters();
  els.overlay.classList.remove('hidden');
  els.filterDrawer.classList.remove('hidden');
}

function clearAllFilters() {
  state.filters = { shape: 'All', length: 'All', style: 'All', color: 'All' };
  state.search = '';
  state.sort = 'featured';
  els.searchInput.value = '';
  els.sortSelect.value = 'featured';
  renderFilters();
  renderProducts();
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function initCollectionPresets() {
  document.querySelectorAll('.collection-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const style = e.currentTarget.dataset.presetStyle;
      if (style) {
        state.filters.style = style;
        renderFilters();
        renderProducts();
      }
    });
  });
}

els.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderActiveTags();
  renderProducts();
});
els.sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});
els.clearFiltersBtn.addEventListener('click', clearAllFilters);
els.emptyClearBtn.addEventListener('click', clearAllFilters);
els.overlay.addEventListener('click', closeModal);
els.closeModalBtn.addEventListener('click', closeModal);
els.openFiltersBtn?.addEventListener('click', openDrawer);
els.openFilterTop?.addEventListener('click', openDrawer);
els.closeDrawerBtn.addEventListener('click', closeModal);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

renderFilters();
renderProducts();
initCollectionPresets();
