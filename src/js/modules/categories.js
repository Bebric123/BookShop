import { loadCategory } from './bookList.js';

/**
 * Initialize category list: set active state on click, load books
 */
export function initCategories() {
  const list = document.getElementById('categories-list');
  if (!list) return;

  const items = list.querySelectorAll('.categories__item');

  items.forEach((item) => {
    item.addEventListener('click', () => {
      if (item.classList.contains('categories__item--active')) return;

      items.forEach((el) => {
        el.classList.remove('categories__item--active');
        const bullet = el.querySelector('.categories__bullet');
        if (bullet) bullet.style.opacity = '0';
      });

      item.classList.add('categories__item--active');
      const bullet = item.querySelector('.categories__bullet');
      if (bullet) bullet.style.opacity = '1';

      const category = item.dataset.category;
      if (category) {
        loadCategory(category);
      }
    });
  });

  // Load books for the initially active category
  const activeItem = list.querySelector('.categories__item--active');
  if (activeItem && activeItem.dataset.category) {
    loadCategory(activeItem.dataset.category);
  }
}
