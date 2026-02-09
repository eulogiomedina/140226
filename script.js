const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const question = document.getElementById('question');
const mainGif = document.getElementById('main-gif');

/// Cambia el evento 'mouseover' por este bloque que cubre ambos:
const huir = () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'absolute';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

noBtn.addEventListener('mouseover', huir); // Para PC
noBtn.addEventListener('touchstart', (e) => { // Para Celular
    e.preventDefault(); // Evita que el clic se ejecute
    huir();
});

// Acción al presionar "Sí"
yesBtn.addEventListener('click', () => {
    question.innerHTML = "¡Sabía que dirías que sí😊! Gracias por llenar mis dias de alegria y hacer que mi corazón lata más fuerte,  prometo que ese dia será maravilloso, sera nuestro primer san valentín juntos Te amo❤️ muchisimo mi princesa hermosa ❤️";
    mainGif.src = "celebracion.gif";
    // Ocultar botones
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
    // OCULTAR EL H2
    message.style.display = 'none';

    createHearts();
});

// 3. Función para la lluvia de corazones
function createHearts() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.classList.add('heart');
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(heart);
            
            // Borrar corazón después de la animación
            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
    }
}