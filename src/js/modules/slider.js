const AUTOPLAY_INTERVAL = 5000;

/**
 * Initialize the image slider
 */
export function initSlider() {
  const sliderEl = document.getElementById('slider');
  const track = document.getElementById('slider-track');
  const dotsContainer = document.getElementById('slider-dots');

  if (!sliderEl || !track || !dotsContainer) return;

  const slides = track.querySelectorAll('.slider__slide');
  const total = slides.length;

  if (total === 0) return;

  let current = 0;
  let timer = null;

  // Create dots
  const dots = Array.from({ length: total }, (_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider__dot' + (i === 0 ? ' slider__dot--active' : '');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function goTo(index) {
    dots[current].classList.remove('slider__dot--active');
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots[current].classList.add('slider__dot--active');
  }

  function next() {
    goTo(current + 1);
  }

  function startAutoplay() {
    stopAutoplay();
    timer = setInterval(next, AUTOPLAY_INTERVAL);
  }

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  // Pause on hover
  sliderEl.addEventListener('mouseenter', stopAutoplay);
  sliderEl.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}
