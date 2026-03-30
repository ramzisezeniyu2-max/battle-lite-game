const canvas =
document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Player
let player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 20,
    color: "lime",
    speed: 5
};

// Bullets
let bullets = [];

// Enemy
let enemy = {};

window.addEventListener("keydown", e => keys[e.keys] = true);
 window.addEventListener("keyup", e =>
    keys[e.key] = false);
 
// Shoot
window.addEventListener("click", e =>
    {
        bullets.push({
            x: player.x,
            y: player.y,
            dx: (e.clientX - player.x) / 20,
            dy: (e.clientY - player.y) / 20,
            size: 5
        });
});

// Game Loop
function update() {
    // Move player
    if (keys["w"]) player.y -=
  player.speed;
    if (keys["s"]) player.y +=
  player.speed;
    if (keys["a"]) player.x -=
  player.speed;
    if (keys["d"]) player.x +=
  player.speed;

    // Move enemy toward player
    let angle = Math.atan2(player.y-
  enemy.y, player.x - enemy.x);
    enemy.x += Math.cos(angle) *
  enemy.speed
    enemy.y += Math.sin(angle) *
  enemy.speed;

  // Move bullets
  bullets.forEach(b => {
    b.x += b.dx;
    b.y += b.dy;
  });

  // Collision
  bullets.forEach((b, i) => {
    let dist = Math.hypot(b.x-
enemy.x, b.y - enemy.y)
    if (dist < enemy.size) {
      enemy.x = Math.random() *
canvas.width;
      enemy.y = Math.random() *
canvas.height;
      bullets.splice(i, 1);
    }
});
}

function draw() {
    ctx.clearRect(0, 0, canvas.width,
canvas.height);

  // Player
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y,
player.size, player.size);

  // Enemy
  ctx.fillStyle = enemy.color;
  ctx.fillRect(enemy.x, enemy.y,
enemy.size, enemy.size);

  // Bullets
  ctx.fillStyle = "white";
  bullets.forEach(b => {
    ctx.fillRect(b.x, b.y, b.size,
b.size);
  })
} 

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameloop);
}

gameLoop(); 