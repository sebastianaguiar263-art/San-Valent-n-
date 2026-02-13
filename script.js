const fechaInicio = new Date(2023, 1, 14, 0, 0, 0); 
const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 320;

let hearts = [];
const colors = ['#ff4d6d', '#ff758f', '#ff85a1', '#fbb1bd', '#c9184a', '#ffb3c1'];

function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / 1000 / 60) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);
    document.getElementById('clock').innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}
setInterval(actualizarContador, 1000);

function drawTree(startX, startY, len, angle, branchWidth) {
    ctx.beginPath();
    ctx.save();
    ctx.strokeStyle = "#4d2e1f";
    ctx.lineWidth = branchWidth;
    ctx.translate(startX, startY);
    ctx.rotate(angle * Math.PI/180);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -len);
    ctx.stroke();

    if(len < 10) {
        // Almacenar posición para que las hojas caigan desde aquí
        if (Math.random() > 0.98) { 
            hearts.push({
                x: startX + Math.sin(angle) * len,
                y: startY - Math.cos(angle) * len,
                size: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 2 + 1,
                drift: Math.random() * 1 - 0.5
            });
        }
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.font = "18px Arial";
        ctx.fillText("🌿", 0, -len);
        ctx.restore();
        return;
    }

    drawTree(0, -len, len*0.75, angle-15, branchWidth*0.7);
    drawTree(0, -len, len*0.75, angle+15, branchWidth*0.7);
    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar el árbol estático (base)
    drawTree(200, 320, 60, 0, 5);

    // Animar corazones que caen
    for (let i = 0; i < hearts.length; i++) {
        let h = hearts[i];
        ctx.fillStyle = h.color;
        ctx.font = `${h.size}5px Arial`;
        ctx.fillText("🩷🩵", h.x, h.y);
        
        h.y += h.speed;
        h.x += h.drift;

        // Eliminar corazones que salen de la pantalla
        if (h.y > canvas.height) {
            hearts.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animate);
}

animate();
