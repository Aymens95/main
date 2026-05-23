const canvas = document.querySelector("#signalCanvas");
const ctx = canvas.getContext("2d");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

let width = 0;
let height = 0;
let particles = [];
let pointer = { x: 0.5, y: 0.5 };

function resize() {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * scale);
  canvas.height = Math.floor(height * scale);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  const count = Math.max(44, Math.min(96, Math.floor(width / 16)));
  particles = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 1.4 + Math.random() * 2.8,
    speed: 0.25 + Math.random() * 0.45,
    angle: (Math.PI * 2 * index) / count,
    drift: Math.random() * 0.9 + 0.2,
  }));
}

function draw() {
  ctx.clearRect(0, 0, width, height);

  const centerX = width * pointer.x;
  const centerY = height * pointer.y;

  for (const particle of particles) {
    particle.angle += 0.0035 * particle.drift;
    particle.x += Math.cos(particle.angle) * particle.speed;
    particle.y += Math.sin(particle.angle) * particle.speed;

    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;

    const distance = Math.hypot(particle.x - centerX, particle.y - centerY);
    const pull = Math.max(0, 1 - distance / 360);
    const radius = particle.radius + pull * 3;

    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 248, 234, ${0.18 + pull * 0.36})`;
    ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const a = particles[i];
      const b = particles[j];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);

      if (distance < 126) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(74, 192, 139, ${0.13 * (1 - distance / 126)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  window.requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  pointer = {
    x: event.clientX / Math.max(1, width),
    y: event.clientY / Math.max(1, height),
  };
});

resize();
draw();
