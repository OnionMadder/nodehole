(async function reviewBannerRotator() {
  const qEl = document.getElementById('review-quote');
  const mEl = document.getElementById('review-meta');
  if (!qEl || !mEl) return;

  let reviews = [];
  try {
    const res = await fetch('https://madsundar.com/data/squirrels-reviews.json', { cache: 'no-store' });
    reviews = await res.json();
  } catch (e) {

    reviews = [{ quote: "damn that girl can code", author: "Anonymous" }];
  }

  let current = -1;
  let timer = null;
  let paused = false;

  function getRandomIndex() {
    if (reviews.length <= 1) return 0;
    let next;
    do {
      next = Math.floor(Math.random() * reviews.length);
    } while (next === current);
    return next;
  }

  function render(idx) {
    const r = reviews[idx];
    qEl.textContent = `"${r.quote}"`;
    mEl.textContent = `- ${r.author}`;
    current = idx;
  }

  function start() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => {
      const nextIdx = getRandomIndex();
      render(nextIdx);
    }, 10000);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  const banner = document.querySelector('.review-banner');
  if (banner) {
    ['mouseenter', 'focusin'].forEach(ev =>
      banner.addEventListener(ev, () => {
        paused = true;
        stop();
      })
    );
    ['mouseleave', 'focusout'].forEach(ev =>
      banner.addEventListener(ev, () => {
        if (paused) {
          paused = false;
          start();
        }
      })
    );
  }

  render(getRandomIndex());
  start();
})();
