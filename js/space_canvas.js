const canvas = document.getElementById("space-canvas");
const ctx = canvas.getContext("2d");

let stars = [];
const STAR_COUNT = 180;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initStars() {
  stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.6 + 0.3,
      alpha: Math.random(),
      deltaAlpha: (Math.random() * 0.015 + 0.003) * (Math.random() < 0.5 ? 1 : -1),
      speedY: Math.random() * 0.15 + 0.03,
      isGold: Math.random() < 0.15 // 15% de estrellas con destello dorado tipo Saturno
    });
  }
}

function animateSpace() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((star) => {
    star.alpha += star.deltaAlpha;
    if (star.alpha <= 0.1 || star.alpha >= 1) {
      star.deltaAlpha *= -1;
    }

    star.y -= star.speedY;
    if (star.y < 0) {
      star.y = canvas.height;
      star.x = Math.random() * canvas.width;
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = star.isGold
      ? `rgba(253, 230, 138, ${star.alpha})`
      : `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(animateSpace);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  initStars();
});

resizeCanvas();
initStars();
animateSpace();