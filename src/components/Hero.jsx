import { PHOTOS } from "../config";

export default function Hero() {
  // list twice so the slide loops with no visible jump
  const loop = [...PHOTOS, ...PHOTOS];

  return (
    <section className="slide hero">
      <div className="bar top" />

      <header className="hero-title">
        <span className="date">10</span>
        <h1>
          <span className="big-h">H</span>appy monthsary
          <br />
          my <em>jacoub!</em>
        </h1>
        <span className="date">28</span>
      </header>

      <div className="track-wrap">
        <div className="track">
          {loop.map((src, i) => (
            <img key={i} src={src} alt="" />
          ))}
        </div>
      </div>

      <div className="bar bottom" />
    </section>
  );
}