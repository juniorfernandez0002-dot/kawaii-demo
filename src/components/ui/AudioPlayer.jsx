import React, { useEffect, useRef, useState } from 'react';
import YouTube from 'react-youtube';

const AudioPlayer = ({ isMuted }) => {
  const playerRef = useRef(null);
  
  // Lista de canciones (puedes añadir más IDs aquí)
  const playlist = ["EUPBImVoRgI", "M9XbJxKSTlk", "nwWm3om-gSw"];
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const onReady = (event) => {
    playerRef.current = event.target;
    // Si no está muteado al cargar, intentamos reproducir
    if (!isMuted) {
      event.target.unMute();
      event.target.playVideo();
    } else {
      event.target.mute();
    }
  };

  const onStateChange = (event) => {
    // Cuando la canción termina (Estado 0), pasamos a la siguiente
    if (event.data === 0) {
      const nextIndex = (currentTrackIndex + 1) % playlist.length;
      setCurrentTrackIndex(nextIndex);
    }
  };

  useEffect(() => {
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(40); // Volumen un poco más bajo para que sea ambiental
        playerRef.current.playVideo();
      }
    }
  }, [isMuted]);

  return (
    <div className="fixed top-0 left-0 w-0 h-0 overflow-hidden pointer-events-none opacity-0 invisible z-[-1]">
      <YouTube
        videoId={playlist[currentTrackIndex]}
        opts={{
          width: '1',
          height: '1',
          playerVars: {
            autoplay: 1,
            controls: 0,
            modestbranding: 1,
            iv_load_policy: 3,
          },
        }}
        onReady={onReady}
        onStateChange={onStateChange}
      />
    </div>
  );
};

export default AudioPlayer;