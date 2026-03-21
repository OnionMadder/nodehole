// squirrels.js — little bureaucore tricks
(function(){
  // Year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Helpers
  const randHex = (len=16) => [...crypto.getRandomValues(new Uint8Array(len/2))]
    .map(b => b.toString(16).padStart(2,"0")).join("");

  const el = (id) => document.getElementById(id);

  // Session / CSRF display (login page has #sess/#csrf)
  if (el("sess")) el("sess").textContent = randHex(12);
  if (el("csrf")) el("csrf").textContent = randHex(10);
  if (el("csrfField")) el("csrfField").value = randHex(20);

  // Geo + last sign-in (login page has #geo/#last)
  if (el("geo")) el("geo").textContent = `±${Math.floor(6 + Math.random()*22)}mi`;
  if (el("last")){
    const mins = Math.floor(4 + Math.random()*160);
    el("last").textContent = `${mins}m ago`;
  }

  // Password: show/hide toggle
  const toggle = el("toggle");
  const pass = el("password");
  if (toggle && pass){
    toggle.addEventListener("click", () => {
      const isPw = pass.type === "password";
      pass.type = isPw ? "text" : "password";
      toggle.textContent = isPw ? "Hide" : "Show";
    });
  }

  // Caps lock warning
  const caps = el("caps");
  if (pass && caps){
    pass.addEventListener("keyup", (e) => {
      const on = e.getModifierState && e.getModifierState("CapsLock");
      caps.style.display = on ? "block" : "none";
    });
  }

  // Password “strength” (pure theater)
  const bar = el("bar");
  if (pass && bar){
    pass.addEventListener("input", () => {
      const v = pass.value || "";
      let score = 0;
      if (v.length >= 6) score += 25;
      if (v.length >= 10) score += 25;
      if (/[A-Z]/.test(v)) score += 15;
      if (/[0-9]/.test(v)) score += 15;
      if (/[^A-Za-z0-9]/.test(v)) score += 20;
      score = Math.min(100, score);
      bar.style.width = `${score}%`;
    });
  }

  // Fake progress dots + spinner
  const spin = el("spin");
  const dots = el("dots");
  const statusText = el("statusText");

  const setStatus = (msg, spinning=false) => {
    if (statusText) statusText.textContent = msg;
    if (spin) spin.style.display = spinning ? "inline-block" : "none";
  };

  let dotTimer = null;
  const startDots = () => {
    if (!dots) return;
    let n = 0;
    dotTimer = setInterval(() => {
      n = (n + 1) % 4;
      dots.textContent = ".".repeat(n);
    }, 350);
  };
  const stopDots = () => {
    if (dotTimer) clearInterval(dotTimer);
    dotTimer = null;
    if (dots) dots.textContent = "";
  };

  // Login submit: delay + denial
  const form = document.getElementById("login");
  if (form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      setStatus("Negotiating keys", true);
      startDots();

      const delay = 1200 + Math.random()*2200;
      setTimeout(() => {
        setStatus("Verifying device trust", true);

        setTimeout(() => {
          stopDots();
          setStatus("Access denied (audit log updated)", false);

          // micro “glitch shake”
          form.animate([
            { transform:"translateX(0)" },
            { transform:"translateX(-2px)" },
            { transform:"translateX(2px)" },
            { transform:"translateX(0)" }
          ], { duration: 220, iterations: 2 });

        }, 1200 + Math.random()*1200);

      }, delay);
    });
  }

  // Optional: “Use one-time code” button theater
  const alt = el("alt");
  if (alt && statusText){
    alt.addEventListener("click", () => {
      setStatus("One-time channel offline (maintenance window)", false);
    });
  }

  // Optional: mild random glitch flicker on any .glitch title
  const g = document.querySelector(".glitch");
  if (g){
    setInterval(() => {
      if (Math.random() < 0.12){
        g.style.filter = "brightness(1.25) contrast(1.2)";
        setTimeout(() => (g.style.filter = ""), 90);
      }
    }, 800);
  }
})();
