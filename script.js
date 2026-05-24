const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;
const stars = [];
const count = 1000;
for (let i = 0; i < count; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: 0,
        vy: 0,
        size: Math.random() * 2 + 1
    });
}
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

})

function drawStar(x, y, size) {
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
        const dx = mouseX - star.x;
        const dy = mouseY - star.y;
        const distance = Math.sqrt(dx * dx + dy * dy)
        const dirx = dx / distance;
        const diry = dy / distance;
        star.vx += dirx * 0.15;
        star.vy += diry * 0.15;
        star.vx *= 0.96;
        star.vy *= 0.96;
        star.x += star.vx;
        star.y += star.vy;
        if (distance < 20) {
            star.x = Math.random() * canvas.width;
            star.y = Math.random() * canvas.height;
            star.vx = 0;
            star.vy = 0;
        }
        drawStar(star.x, star.y, star.size)
    });
    requestAnimationFrame(animate);
}
animate();