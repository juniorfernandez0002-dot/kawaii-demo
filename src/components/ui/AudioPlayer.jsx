import React, { useEffect, useRef, useState } from 'react';
import YouTube from 'react-youtube';

const AudioPlayer = ({ isMuted }) => {
  const playerRef = useRef(null);

  const playlist = ["EUPBImVoRgI", "M9XbJxKSTlk", "nwWm3om-gSw"];
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const onReady = (event) => {
    playerRef.current = event.target;

    if (isMuted) {
      event.target.mute();
    } else {
      event.target.unMute();
      event.target.setVolume(40);
      event.target.playVideo();
    }
  };

  const onStateChange = (event) => {
    if (event.data === 0) {
      setCurrentTrackIndex((i) => (i + 1) % playlist.length);
    }
  };

  useEffect(() => {
    if (!playerRef.current) return;

    if (isMuted) {
      playerRef.current.mute();
    } else {
      playerRef.current.unMute();
      playerRef.current.setVolume(40);
      playerRef.current.playVideo();
    }
  }, [isMuted]);

  return (
    <div
      aria-hidden
      className="
        absolute
        w-px h-px
        overflow-hidden
        pointer-events-none
        opacity-0
        isolate
        contain-layout
      "
    >
      <YouTube
        videoId={playlist[currentTrackIndex]}
        opts={{
          width: 1,
          height: 1,
          playerVars: {
            autoplay: 1,
            controls: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            playsinline: 1,
          },
        }}
        onReady={onReady}
        onStateChange={onStateChange}
      />
    </div>
  );
};

export default AudioPlayer;
