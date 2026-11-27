import { useState } from "react";

const paragraphs = [
  "happy monthsary, my baby! i just wanted to say that i'm very sorry for how difficult it has been to be with me these past few days, but i'm really glad that despite everything, you are still choosing to stay. i am truly grateful for how patient you are with me, even when i unintentionally hurt you. despite that, you still choose to understand where i'm coming from, and that really means so much more to me than i can put into words.",
  "i promise you that i will do better and be better because i never want to see my baby cry again, especially because of me. please stay with me forever, my hubby, okay? i love you so much more than words could ever express, and i am more than willing to share a lifetime with you, my baby boy.",
  "I LOVE YOU SO MUCH! happy first monthsary, my baby blue!",
  "- love, wifey"
];

export default function Letter() {
  const [stage, setStage] = useState("closed"); // closed -> opening -> open

  const openLetter = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => setStage("open"), 700);
  };

  return (
    <section className="slide letter-slide">
      {stage !== "open" && (
        <button className={`envelope ${stage}`} onClick={openLetter}>
          <div className="flap" />
          <span>tap to open</span>
        </button>
      )}

      {stage === "open" && (
        <div className="letter-card">
          <aside className="photo-side">
            <span className="star s1">★</span>
            <span className="star s2">★</span>
            <span className="star s3">★</span>
            <div className="stamp">
              <img src="/images/jacoub.png" alt="Jacoub" />
            </div>
            <div className="tag">my hubby, jacoub</div>
          </aside>

          <article className="letter-text">
            <h2>My Dearest Jacob</h2>
            {paragraphs.map((p, i) => (
              <p key={i} style={{ animationDelay: `${0.4 + i * 0.9}s` }}>
                {p}
              </p>
            ))}
          </article>
        </div>
      )}
    </section>
  );
}