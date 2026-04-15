const CART_KEY = 'bookshop_cart';

/**
 * Load cart from localStorage
 * @returns {Object} Map of bookId -> book data
 */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Persist cart to localStorage
 * @param {Object} cart
 */
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

let cart = loadCart();
const listeners = new Set();

/**
 * Subscribe to cart changes
 * @param {Function} fn
 */
export function onCartChange(fn) {
  listeners.add(fn);
}

function notify() {
  listeners.forEach((fn) => fn(getCartCount()));
}

/**
 * Get total number of items in cart
 * @returns {number}
 */
export function getCartCount() {
  return Object.keys(cart).length;
}

/**
 * Check if a book is in cart
 * @param {string} bookId
 * @returns {boolean}
 */
export function isInCart(bookId) {
  return Boolean(cart[bookId]);
}

/**
 * Toggle a book in/out of cart
 * @param {string} bookId
 * @param {Object} bookData
 * @returns {boolean} true if added, false if removed
 */
export function toggleCart(bookId, bookData) {
  if (cart[bookId]) {
    delete cart[bookId];
    saveCart(cart);
    notify();
    return false;
  } else {
    cart[bookId] = bookData;
    saveCart(cart);
    notify();
    return true;
  }
}

/**
 * Initialize cart badge in header
 */
export function initCart() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;

  const update = (count) => {
    if (count > 0) {
      badge.textContent = count;
      badge.removeAttribute('hidden');
    } else {
      badge.setAttribute('hidden', '');
    }
  };

  onCartChange(update);
  update(getCartCount());
}
