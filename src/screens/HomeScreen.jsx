import { ASSETS } from '../assets';
import { playClickSound } from '../utils/soundEffects';

export default function HomeScreen({ onStart }) {
  function handleStart() {
    playClickSound();
    onStart();
  }

  return (
    <div
      className="home-screen"
      style={{ backgroundImage: `url("${ASSETS.backgrounds.home}")` }}
    >
      <button className="start-btn" onClick={handleStart} aria-label="Start the game">
        START
      </button>
    </div>
  );
}
