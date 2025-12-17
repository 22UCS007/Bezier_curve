const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width  = window.innerWidth;
canvas.height = window.innerHeight;
const P0 = { x: 100, y: canvas.height / 2 };
const P3 = { x: canvas.width - 100, y: canvas.height / 2 };
const P1 = {
  pos: { x: canvas.width * 0.33, y: canvas.height / 2 - 60 },
  vel: { x: 0, y: 0 },
  target: { x: canvas.width * 0.33, y: canvas.height / 2 - 60 }
};

const P2 = {
  pos: { x: canvas.width * 0.66, y: canvas.height / 2 + 60 },
  vel: { x: 0, y: 0 },
  target: { x: canvas.width * 0.66, y: canvas.height / 2 + 60 }
};
const SPRING = 0.05;
const DAMPING = 0.8;
canvas.addEventListener("mousemove", (e) => {
  const mx = e.clientX;
  const my = e.clientY;
  P1.target.x = canvas.width * 0.33 + (mx - canvas.width / 2) * 0.3;
  P1.target.y = canvas.height / 2 + (my - canvas.height / 2) * 0.3 - 60;
  P2.target.x = canvas.width * 0.66 + (mx - canvas.width / 2) * 0.3;
  P2.target.y = canvas.height / 2 + (my - canvas.height / 2) * 0.3 + 60;
});

function updatePoint(point) {
  const dx = point.target.x - point.pos.x;
  const dy = point.target.y - point.pos.y;
  point.vel.x += dx * SPRING;
  point.vel.y += dy * SPRING;
  point.vel.x *= DAMPING;
  point.vel.y *= DAMPING;
  point.pos.x += point.vel.x;
  point.pos.y += point.vel.y;
}
function bezierPoint(t, P0, P1, P2, P3) {
  const u = 1 - t;
  return {
    x:
      u*u*u * P0.x +
      3*u*u*t * P1.x +
      3*u*t*t * P2.x +
      t*t*t * P3.x,

    y:
      u*u*u * P0.y +
      3*u*u*t * P1.y +
      3*u*t*t * P2.y +
      t*t*t * P3.y
  };
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 3;
  for (let t = 0; t <= 1; t += 0.01) {
    const p = bezierPoint(t, P0, P1.pos, P2.pos, P3);
    if (t === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  drawPoint(P0, "black");
  drawPoint(P1.pos, "orange");
  drawPoint(P2.pos, "green");
  drawPoint(P3, "black");
}

function drawPoint(p, color) {
  ctx.beginPath();
  ctx.fillStyle = color;
  ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
  ctx.fill();
}
function animate() {
  updatePoint(P1);
  updatePoint(P2);
  draw();
  requestAnimationFrame(animate);
}

animate();