import { useCallback, useEffect, useRef, useState } from "react";

let apiPromise; // load the YouTube script only once

function loadYouTubeApi() {
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      if (window.YT && window.YT.Player) return resolve(window.YT);
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(s);
    });
  }
  return apiPromise;
}

export function useYouTubePlayer(containerRef, videoId) {
  const playerRef = useRef(null);
  const [positionSec, setPositionSec] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer;
    let dead = false;
    const box = containerRef.current;

    loadYouTubeApi().then((YT) => {
      if (dead || !box) return;
      const mount = document.createElement("div");
      box.appendChild(mount);

      const player = new YT.Player(mount, {
        videoId,
        width: "200",
        height: "200",
        playerVars: { playsinline: 1, rel: 0, controls: 0 },
        events: {
          onReady: () => {
            playerRef.current = player;
            setReady(true);
          },
          onStateChange: (e) => {
            const isPlaying = e.data === YT.PlayerState.PLAYING;
            setPlaying(isPlaying);
            clearInterval(timer);
            // YouTube has no time event, so we read the clock 4x per second
            if (isPlaying) {
              timer = setInterval(
                () => setPositionSec(player.getCurrentTime()),
                250
              );
            }
          },
        },
      });
    });

    return () => {
      dead = true;
      clearInterval(timer);
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
      playerRef.current = null;
      if (box) box.innerHTML = "";
    };
  }, [videoId, containerRef]);

  const play = useCallback(() => {
    if (playerRef.current) playerRef.current.playVideo();
  }, []);
  const pause = useCallback(() => {
    if (playerRef.current) playerRef.current.pauseVideo();
  }, []);

  return { positionSec, playing, ready, play, pause };
}