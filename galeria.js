/* ---------- ESPACIOS PARA IMÁGENES ---------- */
// Cada foto vive dentro de un contenedor con la clase "photo-slot".
// Si el archivo indicado en el "src" del <img> no existe todavía,
// se muestra automáticamente el marcador con el nombre y tamaño sugerido.
// En cuanto reemplaces el archivo (mismo nombre) o cambies el "src" por
// tu propia foto, el marcador desaparece solo.
document.querySelectorAll('.photo-slot .section-photo').forEach((img) => {
  const slot = img.closest('.photo-slot');
  const markEmpty = () => slot.classList.add('is-empty');
  const markFilled = () => slot.classList.remove('is-empty');

  img.addEventListener('error', markEmpty);
  img.addEventListener('load', () => {
    // Una imagen de 0x0 también cuenta como "no encontrada".
    if (img.naturalWidth === 0) {
      markEmpty();
    } else {
      markFilled();
    }
  });

  // Si el navegador ya intentó cargarla antes de que se registrara el evento.
  if (img.complete) {
    if (img.naturalWidth === 0) markEmpty();
  }
});


/* ---------- MENÚ MÓVIL ---------- */
const burgerBtn = document.getElementById('burgerBtn');
const closeBtn = document.getElementById('closeBtn');
const mobileMenu = document.getElementById('mobileMenu');

burgerBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
closeBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});


/* ---------- REPRODUCTOR DE MÚSICA ---------- */
// Añade aquí las canciones de cada uno. "src" debe apuntar al archivo mp3
// (puedes subirlo a la misma carpeta que este sitio y poner solo el nombre).
const playlist = [
  { title: 'Si no estas', src: 'Media/iñigo quintero - Si No Estás (Letra Oficial) - iñigo quintero.mp3' },
  { title: 'Snowman', src: 'Media/Sia - Snowman [Official Video] - Sia.mp3' }
];

let currentTrack = 0;

const audio = document.getElementById('bgAudio');
const player = document.getElementById('musicPlayer');
const toggleBtn = document.getElementById('musicToggle');
const nextBtn = document.getElementById('musicNext');
const titleEl = document.getElementById('musicTitle');

function loadTrack(index, autoplay) {
  const track = playlist[index];
  audio.src = track.src;
  titleEl.textContent = track.title;
  if (autoplay) {
    audio.play().catch(() => {
      // El navegador bloqueó la reproducción automática; se necesita un clic del usuario.
      player.classList.remove('playing');
    });
  }
}

// Si el archivo mp3 no existe o no carga, avisa en el propio reproductor
// en vez de fallar en silencio.
audio.addEventListener('error', () => {
  const track = playlist[currentTrack];
  titleEl.textContent = 'No se encontró: ' + track.src;
  player.classList.remove('playing');
  console.error(
    'No se pudo cargar el audio "' + track.src + '". ' +
    'Revisa que el archivo esté subido junto a index.html y que el nombre coincida exactamente (mayúsculas/minúsculas incluidas).'
  );
});

toggleBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play().catch((err) => {
      console.error('No se pudo reproducir el audio:', err);
    });
  } else {
    audio.pause();
  }
});

nextBtn.addEventListener('click', () => {
  currentTrack = (currentTrack + 1) % playlist.length;
  const wasPlaying = !audio.paused;
  loadTrack(currentTrack, wasPlaying);
});

audio.addEventListener('play', () => player.classList.add('playing'));
audio.addEventListener('pause', () => player.classList.remove('playing'));

// Cuando termina una canción, pasa automáticamente a la siguiente.
audio.addEventListener('ended', () => {
  currentTrack = (currentTrack + 1) % playlist.length;
  loadTrack(currentTrack, true);
});

// Carga la primera canción (sin reproducirla hasta que el usuario le dé play).
loadTrack(currentTrack, false);