/* ===================================================
   ECOMMERCE - MAIN JAVASCRIPT
   main.js
=================================================== */

'use strict';

/* ===================================================
   DOM READY
=================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initMobileDrawer();
  initCountdown();
  initViewToggle();
  initFilterBlocks();
  initGallery();
  initTabs();
  initCart();
  initQtyControls();
  initCartActions();
  initVerifiedToggle();
});

/* ===================================================
   MOBILE DRAWER (Hamburger Nav)
=================================================== */
function initMobileDrawer() {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('overlay');
  const drawerClose = document.getElementById('drawerClose');

  if (!hamburger || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

/* ===================================================
   COUNTDOWN TIMER
=================================================== */
function initCountdown() {
  const daysEl = document.getElementById('countdown-days');
  const hoursEl = document.getElementById('countdown-hours');
  const minsEl = document.getElementById('countdown-mins');
  const secsEl = document.getElementById('countdown-secs');

  if (!daysEl) return;

  // Set target: 3 days from now
  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(target.getHours() + 12);

  function updateCountdown() {
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ===================================================
   GRID / LIST VIEW TOGGLE (Shop Page)
=================================================== */
function initViewToggle() {
  const gridBtn = document.getElementById('viewGrid');
  const listBtn = document.getElementById('viewList');
  const container = document.getElementById('productsContainer');

  if (!gridBtn || !listBtn || !container) return;

  gridBtn.addEventListener('click', () => {
    container.classList.remove('products-list');
    container.classList.add('products-grid');
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
    // Switch product cards to grid style
    document.querySelectorAll('.product-list-card').forEach(c => {
      c.style.display = '';
    });
  });

  listBtn.addEventListener('click', () => {
    container.classList.remove('products-grid');
    container.classList.add('products-list');
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
  });
}

/* ===================================================
   FILTER BLOCK COLLAPSE (Shop Page)
=================================================== */
function initFilterBlocks() {
  document.querySelectorAll('.filter-block h3').forEach(header => {
    header.addEventListener('click', () => {
      const block = header.parentElement;
      block.classList.toggle('collapsed');
    });
  });
}

/* ===================================================
   PRODUCT IMAGE GALLERY (Product Detail Page)
=================================================== */
function initGallery() {
  const mainImg = document.getElementById('galleryMain');
  const thumbs = document.querySelectorAll('.gallery-thumb');

  if (!mainImg || !thumbs.length) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      const src = thumb.querySelector('img').src;
      mainImg.style.opacity = '0';
      mainImg.style.transform = 'scale(0.97)';
      setTimeout(() => {
        mainImg.src = src;
        mainImg.style.transition = 'opacity 0.2s, transform 0.2s';
        mainImg.style.opacity = '1';
        mainImg.style.transform = 'scale(1)';
      }, 150);
    });
  });
}

/* ===================================================
   PRODUCT TABS (Product Detail Page)
=================================================== */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const activeContent = document.getElementById('tab-' + targetTab);
      if (activeContent) activeContent.classList.add('active');
    });
  });
}

/* ===================================================
   CART - Quantity Controls
=================================================== */
function initQtyControls() {
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('.qty-input');
      let val = parseInt(input.value) || 1;

      if (btn.dataset.action === 'plus') {
        val = Math.min(val + 1, 99);
      } else {
        val = Math.max(val - 1, 1);
      }
      input.value = val;
      updateCartTotals();
    });
  });

  document.querySelectorAll('.qty-input').forEach(input => {
    input.addEventListener('change', () => {
      let val = parseInt(input.value);
      if (isNaN(val) || val < 1) val = 1;
      if (val > 99) val = 99;
      input.value = val;
      updateCartTotals();
    });
  });
}

/* ===================================================
   CART - Actions (Remove / Save for Later)
=================================================== */
function initCartActions() {
  // Remove item
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const cartItem = btn.closest('.cart-item');
      if (!cartItem) return;
      cartItem.style.opacity = '0';
      cartItem.style.transform = 'translateX(-20px)';
      cartItem.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        cartItem.remove();
        updateCartTotals();
        updateCartCount();
      }, 300);
    });
  });

  // Save for later
  document.querySelectorAll('.save-later').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = 'Saved!';
      btn.style.color = 'var(--green)';
    });
  });
}

/* ===================================================
   CART - Update Totals
=================================================== */
function updateCartTotals() {
  const subtotalEl = document.getElementById('summarySubtotal');
  const totalEl = document.getElementById('summaryTotal');
  const discountEl = document.getElementById('summaryDiscount');

  if (!subtotalEl) return;

  let subtotal = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    const priceEl = item.querySelector('[data-price]');
    const qtyInput = item.querySelector('.qty-input');
    if (priceEl && qtyInput) {
      subtotal += parseFloat(priceEl.dataset.price) * parseInt(qtyInput.value);
    }
  });

  const discount = subtotal > 100 ? subtotal * 0.1 : 0;
  const tax = subtotal * 0.07;
  const total = subtotal - discount + tax;

  subtotalEl.textContent = '$' + subtotal.toFixed(2);
  if (discountEl) discountEl.textContent = discount > 0 ? '-$' + discount.toFixed(2) : '-$0.00';
  if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
}

/* ===================================================
   CART - Update Cart Count in Header
=================================================== */
function updateCartCount() {
  const count = document.querySelectorAll('.cart-item').length;
  const badge = document.querySelector('.cart-count');
  if (badge) badge.textContent = count;
  const cartTitle = document.querySelector('.cart-title');
  if (cartTitle) cartTitle.textContent = `My cart (${count})`;
}

/* ===================================================
   CART - Initialize totals on page load
=================================================== */
function initCart() {
  updateCartTotals();
}

/* ===================================================
   VERIFIED TOGGLE
=================================================== */
function initVerifiedToggle() {
  const toggle = document.getElementById('verifiedToggle');
  if (!toggle) return;
  toggle.addEventListener('change', () => {
    const products = document.querySelectorAll('.product-list-card, .product-card');
    // In real app: filter by verified. Here just a visual demo
  });
}

/* ===================================================
   INQUIRY FORM VALIDATION
=================================================== */
const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = inquiryForm.querySelectorAll('input, select');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        inp.style.borderColor = '#FA3434';
        valid = false;
      } else {
        inp.style.borderColor = '';
      }
    });
    if (valid) {
      const btn = inquiryForm.querySelector('.btn-send');
      btn.textContent = 'Request Sent!';
      btn.style.background = 'var(--green)';
      setTimeout(() => {
        btn.textContent = 'Send Inquiry';
        btn.style.background = '';
        inquiryForm.reset();
      }, 2500);
    }
  });
}

/* ===================================================
   COUPON CODE
=================================================== */
const couponBtn = document.getElementById('applyCoupon');
if (couponBtn) {
  couponBtn.addEventListener('click', () => {
    const input = document.getElementById('couponInput');
    if (input && input.value.trim()) {
      couponBtn.textContent = 'Applied!';
      couponBtn.style.background = 'var(--green)';
      couponBtn.style.borderColor = 'var(--green)';
      setTimeout(() => {
        couponBtn.textContent = 'Apply';
        couponBtn.style.background = '';
        couponBtn.style.borderColor = '';
      }, 2500);
    }
  });
}

/* ===================================================
   ADD TO CART (Shop / Product pages)
=================================================== */
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const badge = document.querySelector('.cart-count');
    const originalText = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = 'var(--green)';
    btn.style.borderColor = 'var(--green)';
    if (badge) badge.textContent = parseInt(badge.textContent || 0) + 1;
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 1500);
  });
});

/* ===================================================
   STICKY HEADER SHADOW
=================================================== */
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (header) {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.12)';
    } else {
      header.style.boxShadow = '0 1px 6px rgba(0,0,0,0.05)';
    }
  }
});

/* ===================================================
   SEARCH BAR FOCUS ENHANCEMENT
=================================================== */
const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      window.location.href = 'shop.html';
    }
  });
}

/* ===================================================
   PRODUCT CARD CLICK → PRODUCT PAGE
=================================================== */
document.querySelectorAll('.product-card-sm, .product-card').forEach(card => {
  card.addEventListener('click', function (e) {
    if (e.target.classList.contains('btn') || e.target.closest('.btn')) return;
    window.location.href = 'product.html';
  });
});
