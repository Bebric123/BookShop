import { fetchBooks } from './api.js';
import { createBookCard } from './bookCard.js';

const BOOKS_PER_PAGE = 6;

let currentCategory = '';
let currentStartIndex = 0;
let totalItems = 0;
let isLoading = false;

const grid = document.getElementById('books-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const loadingEl = document.getElementById('catalog-loading');

function setLoading(state) {
  isLoading = state;
  if (loadingEl) {
    if (state) {
      loadingEl.removeAttribute('hidden');
    } else {
      loadingEl.setAttribute('hidden', '');
    }
  }
}

function updateLoadMoreBtn() {
  if (!loadMoreBtn) return;
  // Show button only if there are potentially more results
  if (currentStartIndex > 0 && currentStartIndex < totalItems) {
    loadMoreBtn.removeAttribute('hidden');
  } else {
    loadMoreBtn.setAttribute('hidden', '');
  }
}

/**
 * Render a batch of Google Books volumes into the grid.
 * Books are shown as long as they have a title — other missing fields
 * are handled gracefully inside createBookCard (hidden rows, placeholder image, etc.)
 * @param {Array} items
 */
function renderBooks(items) {
  if (!grid) return;
  items
    .filter((volume) => volume.volumeInfo?.title) // minimal sanity check
    .forEach((volume) => {
      const card = createBookCard(volume.volumeInfo, volume.id, volume.saleInfo);
      grid.appendChild(card);
    });
}

/**
 * Load books for the given category (replaces current list)
 * @param {string} category
 */
export async function loadCategory(category) {
  if (isLoading) return;

  currentCategory = category;
  currentStartIndex = 0;
  totalItems = 0;

  if (grid) grid.innerHTML = '';
  if (loadMoreBtn) loadMoreBtn.setAttribute('hidden', '');

  setLoading(true);

  try {
    const result = await fetchBooks(category, 0, BOOKS_PER_PAGE);
    totalItems = result.totalItems;
    currentStartIndex = result.items.length;
    renderBooks(result.items);
    updateLoadMoreBtn();
  } catch (err) {
    console.error('Failed to load books:', err);
    if (grid) {
      grid.innerHTML = '<p style="padding:16px;color:#aaa;font-size:14px;">Failed to load books. Please try again later.</p>';
    }
  } finally {
    setLoading(false);
  }
}

/**
 * Load the next page of books for the current category
 */
async function loadMore() {
  if (isLoading) return;

  setLoading(true);
  if (loadMoreBtn) loadMoreBtn.setAttribute('hidden', '');

  try {
    const result = await fetchBooks(currentCategory, currentStartIndex, BOOKS_PER_PAGE);

    if (result.items.length === 0) {
      // No more results from API
      return;
    }

    currentStartIndex += result.items.length;
    totalItems = result.totalItems;
    renderBooks(result.items);
    updateLoadMoreBtn();
  } catch (err) {
    console.error('Failed to load more books:', err);
    if (loadMoreBtn) loadMoreBtn.removeAttribute('hidden');
  } finally {
    setLoading(false);
  }
}

/**
 * Attach Load More button click handler
 */
export function initLoadMore() {
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', loadMore);
  }
}
