import arigatoSound from '../assets/sonido/arigato-37624.mp3';

let sharedAudio = null;

const getSharedAudio = () => {
  if (typeof window === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio(arigatoSound);
    sharedAudio.preload = 'auto';
    sharedAudio.volume = 0.75;
  }
  return sharedAudio;
};

/**
 * Reproduce el sonido kawaii ("Arigato") de forma sincrónica dentro del gesto del usuario
 * para evitar bloqueos de autoplay en navegadores modernos.
 */
export const playArigatoSound = () => {
  const audio = getSharedAudio();
  if (!audio) return;
  try {
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  } catch {
    // Ignorar errores en entornos sin dispositivo de audio
  }
};
