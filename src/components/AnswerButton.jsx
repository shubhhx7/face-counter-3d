const NUM_COLORS = {
  1: { from: '#FFA74F', to: '#E85A1A', shadow: '#A83A00' },
  2: { from: '#6DC8FF', to: '#2176C7', shadow: '#10508A' },
  3: { from: '#C8A8FF', to: '#7B4EE8', shadow: '#5230A8' },
  6: { from: '#4DEBB8', to: '#00B87A', shadow: '#007A50' },
};

export default function AnswerButton({ number, selected, isCorrect, onClick, disabled }) {
  const c = NUM_COLORS[number] || NUM_COLORS[1];
  let cls = 'answer-btn';
  if (selected && isCorrect)  cls += ' correct';
  else if (selected && !isCorrect) cls += ' wrong';

  return (
    <button
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-label={`${number} faces`}
    >
      <span
        className="answer-btn-circle"
        style={{
          background: `linear-gradient(145deg, ${c.from} 0%, ${c.to} 100%)`,
          boxShadow: `0 7px 0 ${c.shadow}, 0 10px 20px rgba(0,0,0,0.28), inset 0 2px 8px rgba(255,255,255,0.38)`,
        }}
      >
        <span className="answer-btn-number">{number}</span>
      </span>
    </button>
  );
}
