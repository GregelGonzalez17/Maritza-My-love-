/* ==========================================================
   Corazones flotantes — solo cambia el ESTILO, la lógica
   y los nombres de función son los mismos de siempre.
   ========================================================== */

const PALETA_CORAZONES = [
    "#ff5f8f",
    "#e8a9bd",
    "#c34c72",
    "#f0d6a8",
    "#ffd1df"
];

function crearCorazon(config){

    const corazon = document.createElement("div");

    corazon.innerHTML = "❤";
    corazon.className = "corazon";

    // Posición horizontal (con margen para que nunca provoque scroll)
    corazon.style.left = (2 + Math.random() * 94) + "vw";

    // Tamaño variado
    const tam = config.min + Math.random() * (config.max - config.min);
    corazon.style.fontSize = tam.toFixed(1) + "px";

    // Velocidad variada
    const dur = config.durMin + Math.random() * (config.durMax - config.durMin);
    corazon.style.animationDuration = dur.toFixed(2) + "s";

    // Color variado
    corazon.style.color = PALETA_CORAZONES[Math.floor(Math.random() * PALETA_CORAZONES.length)];

    // Opacidad variada
    corazon.style.opacity = (config.opMin + Math.random() * (config.opMax - config.opMin)).toFixed(2);

    // Algunos corazones salen desenfocados: dan sensación de profundidad
    if(Math.random() < 0.35){
        corazon.style.filter = "blur(" + (1.5 + Math.random() * 3.5).toFixed(1) + "px)";
    }

    // Ligera inclinación inicial
    corazon.style.rotate = (-18 + Math.random() * 36).toFixed(1) + "deg";

    document.querySelector(".corazones").appendChild(corazon);

    // Se elimina al terminar su animación (sin dejar basura en el DOM)
    corazon.addEventListener("animationend", () => corazon.remove());
    setTimeout(() => corazon.remove(), (dur * 1000) + 1200);
}

function mostrarMensaje(){

    const mensaje = document.getElementById("sorpresa");

    mensaje.classList.remove("oculto");
    mensaje.scrollIntoView({ behavior: "smooth", block: "nearest" });

    lanzarCorazones();
}

function lanzarCorazones(){

    // Ráfaga escalonada: más natural que 40 corazones de golpe
    for(let i = 0; i < 40; i++){
        setTimeout(() => {
            crearCorazon({
                min: 16, max: 38,
                durMin: 3.5, durMax: 7,
                opMin: 0.55, opMax: 1
            });
        }, i * 40);
    }
}

// Lluvia ambiental continua, más pequeña y discreta
setInterval(() => {
    crearCorazon({
        min: 10, max: 24,
        durMin: 6, durMax: 11,
        opMin: 0.3, opMax: 0.75
    });
}, 700);
