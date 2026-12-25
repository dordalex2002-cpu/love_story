(() => {
  const btn = document.getElementById("loveBtn");
  const reveal = document.getElementById("revealText");
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  // ---- Размер канваса под экран ----
  let W = 0, H = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // ---- Конфетти ----
  const COLORS = ["#ff6b9d", "#ff8fb1", "#ffb3d1", "#ffffff", "#ffd1e3", "#ffa5c4"];
  let particles = [];
  let rafId = null;

  function burst(x, y, count = 90) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 8;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4, // лёгкий подброс вверх
        size: 4 + Math.random() * 6,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1,
        shape: Math.random() < 0.5 ? "rect" : "circle",
      });
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += 0.22;          // гравитация
      p.vx *= 0.99;          // сопротивление воздуха
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 0.008;

      if (p.life <= 0 || p.y > H + 40) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, W, H);
    }
  }

  // ---- Клик по кнопке ----
  btn.addEventListener("click", () => {
    reveal.classList.add("show");

    // Центр кнопки в координатах окна
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    burst(cx, cy, 110);

    // Небольшая вибрация на мобильных (если поддерживается)
    if (navigator.vibrate) navigator.vibrate(30);
  });
})();