import { useState } from "react";
import Lock from "./components/Lock";
import Hero from "./components/Hero";
import Letter from "./components/Letter";
import SongSlide from "./components/SongSlide";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) return <Lock onUnlock={() => setUnlocked(true)} />;

  return (
    <main className="snap">
      <Hero />
      <Letter />
      <SongSlide />
    </main>
  );
}