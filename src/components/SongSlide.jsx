import { useRef } from "react";
import { SONG } from "../config";
import { useLyrics } from "../hooks/useLyrics";
import { useYouTubePlayer } from "../hooks/useYouTubePlayer";

const LINE_H = 56; // must match .lyric height in CSS
const BOX_H = 520; // must match .lyrics-window height in CSS

export default function SongSlide() {
  const playerBox = useRef(null);
  const { positionSec } = useYouTubePlayer(playerBox, SONG.youtubeId);
  const { lines, status } = useLyrics(SONG.title, SONG.artist);

  // last line whose timestamp has passed (-1 = song hasn't reached line 1)
  let active = -1;
  lines.forEach((l, i) => {
    if (positionSec + 0.3 >= l.time) active = i; // +0.3 = small sync nudge
  });

  const offset = BOX_H / 2 - (Math.max(active, 0) * LINE_H + LINE_H / 2);

  return (
    <section className="slide song-slide">
      <div className="bar top" />

      <div className="song-left">
        {/* <img
          className="cover"
          src={`https://img.youtube.com/vi/${SONG.youtubeId}/hqdefault.jpg`}
          alt="cover"
        /> */}
        {/* <h3>{SONG.title}</h3>
        <p>{SONG.artist}</p> */}
        <div ref={playerBox} className="player-box" />
      </div>

      <div className="lyrics-window">
        {status === "loading" && <p className="note">loading lyrics…</p>}
        {status === "none" && <p className="note">no synced lyrics found</p>}
        {status === "error" && <p className="note">couldn't load lyrics</p>}

        <div
          className="lyrics-track"
          style={{ transform: `translateY(${offset}px)` }}
        >
          {lines.map((l, i) => (
            <div key={i} className={`lyric ${i === active ? "on" : ""}`}>
              {l.text}
            </div>
          ))}
        </div>
      </div>

      <div className="bar bottom" />
    </section>
  );
}