import { isInCart, toggleCart } from './cart.js';

const PLACEHOLDER_IMAGE = 'https://placehold.co/128x190/e8e8f0/6b7c93?text=No+Cover';

/**
 * Render 5 stars based on rating value (supports half stars)
 * @param {number} rating - 0 to 5
 * @returns {string} HTML string
 */
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<span class="book-card__star book-card__star--filled">★</span>';
    } else if (i - 0.5 <= rating) {
      html += '<span class="book-card__star book-card__star--half">★</span>';
    } else {
      html += '<span class="book-card__star">★</span>';
    }
  }
  return html;
}

/**
 * Format large numbers: 1100000 -> 1.1M, 1500 -> 1.5K
 * @param {number} n
 * @returns {string}
 */
function formatCount(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

/**
 * Escape HTML entities to prevent XSS from API data
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Create a book card DOM element
 * @param {Object} volumeInfo  - Google Books volumeInfo object
 * @param {string} bookId      - Google Books volume ID
 * @param {Object} [saleInfo]  - Google Books saleInfo object (sibling of volumeInfo in API)
 * @returns {HTMLElement}
 */
export function createBookCard(volumeInfo, bookId, saleInfo = {}) {
  const {
    title = 'Untitled',
    authors = [],
    description = '',
    imageLinks,
    averageRating,
    ratingsCount,
  } = volumeInfo;

  // Cover: use thumbnail from API, fall back to placeholder
  const coverUrl = imageLinks?.thumbnail
    ? imageLinks.thumbnail.replace('http://', 'https://')
    : PLACEHOLDER_IMAGE;

  // Authors: join multiple with comma
  const authorsText = authors.length > 0
    ? authors.map(escapeHtml).join(', ')
    : 'Unknown Author';

  // Rating row: show filled stars if rated, 5 empty stars + label if not
  const ratingHTML = averageRating
    ? `<div class="book-card__rating">
         <div class="book-card__stars">${renderStars(averageRating)}</div>
         ${ratingsCount
           ? `<span class="book-card__reviews">${formatCount(ratingsCount)} review</span>`
           : ''}
       </div>`
    : `<div class="book-card__rating">
         <div class="book-card__stars">${renderStars(0)}</div>
         <span class="book-card__reviews book-card__reviews--none">No ratings yet</span>
       </div>`;

  // Price: saleInfo is a top-level sibling of volumeInfo in the API response
  const retailPrice = saleInfo?.retailPrice;
  const priceHTML = retailPrice
    ? `<p class="book-card__price">${retailPrice.currencyCode === 'USD' ? '$' : retailPrice.currencyCode + ' '}${Number(retailPrice.amount).toFixed(2)}</p>`
    : '';

  const inCart = isInCart(bookId);
  const btnText = inCart ? 'In the cart' : 'Buy now';
  const btnClass = inCart
    ? 'book-card__buy-btn book-card__buy-btn--in-cart'
    : 'book-card__buy-btn';

  const card = document.createElement('article');
  card.className = 'book-card';
  card.dataset.bookId = bookId;

  card.innerHTML = `
    <div class="book-card__cover-wrapper">
      <img
        class="book-card__cover"
        src="${coverUrl}"
        alt="${escapeHtml(title)}"
        loading="lazy"
        onerror="this.src='${PLACEHOLDER_IMAGE}'"
      />
    </div>
    <div class="book-card__info">
      <p class="book-card__author">${authorsText}</p>
      <h3 class="book-card__title">${escapeHtml(title)}</h3>
      ${ratingHTML}
      ${description ? `<p class="book-card__description">${escapeHtml(description)}</p>` : ''}
      ${priceHTML}
      <button class="${btnClass}" type="button" data-book-id="${bookId}">
        ${btnText}
      </button>
    </div>
  `;

  const buyBtn = card.querySelector('.book-card__buy-btn');
  buyBtn.addEventListener('click', () => {
    const added = toggleCart(bookId, { title, authors, coverUrl, retailPrice });
    buyBtn.textContent = added ? 'In the cart' : 'Buy now';
    buyBtn.classList.toggle('book-card__buy-btn--in-cart', added);
  });

  return card;
}
