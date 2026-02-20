// Snow Animation
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

function createSnowflakes() {
    for (let i = 0; i < 150; i++) {
        snowflakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 4 + 1,
            speed: Math.random() * 1 + 0.5
        });
    }
}

function drawSnowflakes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.beginPath();

    snowflakes.forEach(flake => {
        ctx.moveTo(flake.x, flake.y);
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    });

    ctx.fill();
    moveSnowflakes();
}

function moveSnowflakes() {
    snowflakes.forEach(flake => {
        flake.y += flake.speed;
        if (flake.y > canvas.height) {
            flake.y = 0;
            flake.x = Math.random() * canvas.width;
        }
    });
}

function updateSnow() {
    drawSnowflakes();
    requestAnimationFrame(updateSnow);
}

createSnowflakes();
updateSnow();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Ice Crack Effect
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const crack = document.getElementById("ice-crack");
    crack.classList.add("crack-active");

    setTimeout(() => {
        crack.classList.remove("crack-active");
        alert("Login Successful ❄️");
    }, 1200);
});
