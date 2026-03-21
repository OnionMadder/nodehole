/* reviewBanner.js — Glitched Bureaucore Dropdown Logic Only */
(() => {
  const KEY = "om_dropdown_login_dismissed_v2";
  const DAYS = 1;
  const dismissedAt = Number(localStorage.getItem(KEY) || 0);
  const now = Date.now();

  if (dismissedAt && now - dismissedAt < DAYS * 86400000) return;

  // Internal Logic Constants
  const TRACE = `TRACE-${Math.random().toString(16).toUpperCase().slice(2, 10)}`;
  const QUOTE = "SYSTEM REQUIRES AUTHENTICATION TO PROCEED.";

  // Build DOM
  const banner = document.createElement("div");
  banner.className = "om-review-banner";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-label", "Login required");

  banner.innerHTML = `
    <div class="omrb-inner">
      <div class="omrb-left">
        <div class="omrb-tag">
          <span class="omrb-class">SECURE_NODE</span>
          <span class="omrb-trace">${TRACE}</span>
        </div>
        <div class="omrb-stars" aria-hidden="true">★★★★★</div>
        <div class="omrb-quote">
          <span class="omrb-qmark">“</span>${QUOTE}<span class="omrb-qmark">”</span>
        </div>
        <div class="omrb-meta">
          <span class="omrb-who">— ADMIN_ROOT</span>
          <span class="omrb-dot">•</span>
          <span class="omrb-action">PENDING_AUTH</span>
        </div>
      </div>
      <div class="omrb-right">
        <a class="omrb-btn" href="/login/">USER_PORTAL</a>
        <button class="omrb-x" type="button" aria-label="Dismiss login" data-omrb="dismiss">✕</button>
      </div>
    </div>
    <div class="omrb-line"></div>
  `;

  document.body.prepend(banner);

  // Dismissal Logic
  const dismissBtn = banner.querySelector('[data-omrb="dismiss"]');
  dismissBtn?.addEventListener("click", () => {
    localStorage.setItem(KEY, String(Date.now()));
    banner.classList.add("omrb-glitch");
    setTimeout(() => banner.remove(), 220);
  });

  // Background Glitch Interval
  setInterval(() => {
    if (Math.random() < 0.12) {
      banner.classList.add("omrb-glitch");
      setTimeout(() => banner.classList.remove("omrb-glitch"), 220);
    }
  }, 1500);
})();