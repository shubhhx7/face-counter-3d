export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateOptions(shape) {
  const { faces } = shape;
  const wrong = [1, 2, 3, 6].filter(n => n !== faces);
  const twoWrong = shuffle(wrong).slice(0, 2);
  return shuffle([faces, ...twoWrong]);
}

export function getStars(score, total) {
  if (score === total) return 3;
  if (score >= 3) return 2;
  return 1;
}

export function getTitle(score, total) {
  if (score === total) return 'Perfect!';
  if (score >= 3) return 'Great Job!';
  return 'Nice Try!';
}
