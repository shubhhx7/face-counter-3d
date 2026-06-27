import { useState, useEffect } from 'react';
import { generateOptions } from '../utils/gameUtils';
import { TOTAL_ROUNDS } from '../data/shapes';
import { ASSETS } from '../assets';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';
import ShapeDisplay from '../components/ShapeDisplay';
import AnswerButton from '../components/AnswerButton';

export default function GameScreen({ roundShapes, currentRound, score, onRoundComplete }) {
  const shape = roundShapes[currentRound];

  const [options, setOptions]   = useState([]);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [locked, setLocked]     = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (!shape) return;
    setOptions(generateOptions(shape));
    setSelected(null);
    setFeedback(null);
    setLocked(false);
    setBouncing(false);
    setAttempts(0);
  }, [shape]);

  function handleAnswer(num) {
    if (locked) return;
    setLocked(true);
    setSelected(num);

    const isCorrect = num === shape.faces;
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      playCorrectSound();
      setBouncing(true);
      setTimeout(() => {
        setBouncing(false);
        onRoundComplete(true);
      }, 1100);
    } else {
      playWrongSound();
      const next = attempts + 1;
      setAttempts(next);

      if (next >= 2) {
        setTimeout(() => onRoundComplete(false), 900);
      } else {
        setTimeout(() => {
          setSelected(null);
          setFeedback(null);
          setLocked(false);
        }, 850);
      }
    }
  }

  if (!shape) return null;

  const feedbackClass = feedback
    ? `feedback-badge visible ${feedback}`
    : 'feedback-badge';

  return (
    <div
      className="game-screen"
      style={{ backgroundImage: `url("${ASSETS.backgrounds.game}")` }}
    >
      <div className="top-bar">
        <div className="round-badge">Round {currentRound + 1} / {TOTAL_ROUNDS}</div>
        <div className="score-badge">Score: {score}</div>
      </div>

      {/* Question banner — feedback badge floats just below it */}
      <div className="question-banner">
        <p className="question-text">How many faces does this shape have?</p>
        <h2 className="shape-name">{shape.name}</h2>
        <div className={feedbackClass} aria-live="polite">
          {feedback === 'correct' && '✓ Correct!'}
          {feedback === 'wrong'   && 'Try again!'}
        </div>
      </div>

      <ShapeDisplay shape={shape} bouncing={bouncing} />

      <div className="answer-row">
        {options.map((num) => (
          <AnswerButton
            key={num}
            number={num}
            selected={selected === num}
            isCorrect={num === shape.faces}
            onClick={() => handleAnswer(num)}
            disabled={locked}
          />
        ))}
      </div>
    </div>
  );
}
