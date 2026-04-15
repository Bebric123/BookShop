import '../scss/main.scss';
import { initSlider } from './modules/slider.js';
import { initCategories } from './modules/categories.js';
import { initLoadMore } from './modules/bookList.js';
import { initCart } from './modules/cart.js';

document.addEventListener('DOMContentLoaded', () => {
  initCart();
  initSlider();
  initCategories();
  initLoadMore();
});
