import { useEffect, useState } from "react";

// "[01:23.45] some text"  ->  { time: 83.45, text: "some text" }
function parseLrc(lrc) {
  return lrc
    .split("\n")
    .map((line) => {
      const m = line.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);
      if (!m) return null;
      return { time: Number(m[1]) * 60 + Number(m[2]), text: m[3] };
    })
    .filter((l) => l && l.text);
}

export function useLyrics(title, artist) {
  const [lines, setLines] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    const url =
      "https://lrclib.net/api/search?track_name=" +
      encodeURIComponent(title) +
      "&artist_name=" +
      encodeURIComponent(artist);

    fetch(url)
      .then((r) => r.json())
      .then((results) => {
        if (cancelled) return;
        const hit = results.find((r) => r.syncedLyrics);
        if (!hit) return setStatus("none");
        setLines(parseLrc(hit.syncedLyrics));
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));

    return () => {
      cancelled = true;
    };
  }, [title, artist]);

  return { lines, status };
}