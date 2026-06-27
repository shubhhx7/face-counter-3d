import { ASSETS } from '../assets';
import { getStars, getTitle } from '../utils/gameUtils';
import { TOTAL_ROUNDS } from '../data/shapes';
import { playClickSound } from '../utils/soundEffects';

export default function ResultScreen({ score, onPlayAgain, onHome }) {
  const stars = getStars(score, TOTAL_ROUNDS);
  const title = getTitle(score, TOTAL_ROUNDS);

  return (
    <div
      className="result-screen"
      style={{ backgroundImage: `url("${ASSETS.backgrounds.result}")` }}
    >
      {/* Floating confetti layer */}
      <div className="result-bg-deco" aria-hidden="true">
        <span className="rbd rbd-1">🌟</span>
        <span className="rbd rbd-2">✨</span>
        <span className="rbd rbd-3">🎊</span>
        <span className="rbd rbd-4">⭐</span>
        <span className="rbd rbd-5">🎉</span>
        <span className="rbd rbd-6">💫</span>
        <span className="rbd rbd-7">🌟</span>
        <span className="rbd rbd-8">✨</span>
        <span className="rbd rbd-9">🎈</span>
        <span className="rbd rbd-10">🌈</span>
      </div>

      <div className="result-card-wrapper">
        {/* Spinning golden sun rays */}
        <div className="result-rays" aria-hidden="true" />

        {/* Pulsing halo ring around trophy */}
        <div className="result-trophy-halo" aria-hidden="true" />

        {/* Trophy — floats above card */}
        <div className="result-trophy" aria-hidden="true">🏆</div>

        {/* ── Reward card ── */}
        <div className="result-card">
          {/* Score-based title ribbon */}
          <div className="result-ribbon">
            <span className="ribbon-gem" aria-hidden="true">✦</span>
            {title.toUpperCase()}
            <span className="ribbon-gem" aria-hidden="true">✦</span>
          </div>

          {/* Score */}
          <div className="result-score-display" aria-label={`${score} out of ${TOTAL_ROUNDS}`}>
            <span className="result-score-num">{score}</span>
            <span className="result-score-sep">/</span>
            <span className="result-score-total">{TOTAL_ROUNDS}</span>
          </div>

          {/* Star rating */}
          <div className="result-stars" aria-label={`${stars} out of 3 stars`}>
            {Array.from({ length: 3 }, (_, i) => (
              <span key={i} className={`result-star ${i < stars ? 'lit' : 'dim'}`}>⭐</span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="result-buttons">
            <button
              className="result-play-again"
              onClick={() => { playClickSound(); onPlayAgain(); }}
            >
              ▶ Play Again
            </button>
            <button
              className="result-home"
              onClick={() => { playClickSound(); onHome(); }}
            >
              🏠 Home
            </button>
          </div>
        </div>

        {/* Purple pedestal beneath card */}
        <div className="result-base" aria-hidden="true" />
      </div>
    </div>
  );
}
