import { useState } from 'react';
import { shuffle } from './utils/gameUtils';
import { SHAPES, TOTAL_ROUNDS } from './data/shapes';
import { setSoundEnabled } from './utils/soundEffects';
import HomeScreen   from './screens/HomeScreen';
import GameScreen   from './screens/GameScreen';
import ResultScreen from './screens/ResultScreen';
import SoundToggle  from './components/SoundToggle';
import './index.css';

export default function App() {
  const [screen, setScreen]             = useState('home');
  const [score, setScore]               = useState(0);
  const [currentRound, setCurrentRound] = useState(0);
  const [roundShapes, setRoundShapes]   = useState([]);
  const [soundEnabled, setSoundState]   = useState(true);

  function toggleSound() {
    setSoundState(prev => {
      setSoundEnabled(!prev);
      return !prev;
    });
  }

  function startGame() {
    setRoundShapes(shuffle([...SHAPES]));
    setCurrentRound(0);
    setScore(0);
    setScreen('playing');
  }

  function handleRoundComplete(wasCorrect) {
    const newScore = score + (wasCorrect ? 1 : 0);
    if (currentRound >= TOTAL_ROUNDS - 1) {
      setScore(newScore);
      setScreen('result');
    } else {
      setScore(newScore);
      setCurrentRound(r => r + 1);
    }
  }

  return (
    <>
      {screen === 'home' && (
        <HomeScreen onStart={startGame} />
      )}
      {screen === 'playing' && roundShapes.length > 0 && (
        <GameScreen
          roundShapes={roundShapes}
          currentRound={currentRound}
          score={score}
          onRoundComplete={handleRoundComplete}
        />
      )}
      {screen === 'result' && (
        <ResultScreen
          score={score}
          onPlayAgain={startGame}
          onHome={() => setScreen('home')}
        />
      )}
      <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />
    </>
  );
}
