import { useEffect, useState } from "react";
import { PASSCODE } from "../config";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

export default function Lock({ onUnlock }) {
  const [input, setInput] = useState("");
  const [wrong, setWrong] = useState(false);

  const press = (k) => {
    if (wrong) return;
    if (k === "⌫") return setInput((p) => p.slice(0, -1));
    if (k === "") return;
    setInput((p) => (p.length < PASSCODE.length ? p + k : p));
  };

  // check the code as soon as all digits are typed
  useEffect(() => {
    if (input.length !== PASSCODE.length) return;
    if (input === PASSCODE) {
      const t = setTimeout(onUnlock, 300);
      return () => clearTimeout(t);
    }
    setWrong(true);
    const t = setTimeout(() => {
      setWrong(false);
      setInput("");
    }, 700);
    return () => clearTimeout(t);
  }, [input, onUnlock]);

  // keyboard support
  useEffect(() => {
    const onKey = (e) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("⌫");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section className="lock">
      <div className="bar top" />
      <h1 className="lock-title">for my jacoub</h1>
      <p className="lock-sub">enter our passcode</p>

      <div className={`dots ${wrong ? "shake" : ""}`}>
        {Array.from({ length: PASSCODE.length }).map((_, i) => (
          <span key={i} className={`dot ${i < input.length ? "filled" : ""}`} />
        ))}
      </div>

      <div className="keypad">
        {KEYS.map((k, i) => (
          <button
            key={i}
            className={`key ${k === "" ? "empty" : ""}`}
            onClick={() => press(k)}
            tabIndex={k === "" ? -1 : 0}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="bar bottom" />
    </section>
  );
}