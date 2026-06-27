import SpriteImg from './SpriteImg';
import { SHEET_URL, SHEET_W, SHEET_H, SPRITES } from '../data/sprites';

export default function SoundToggle({ enabled, onToggle }) {
  const sprite = enabled ? SPRITES.SOUND_ON : SPRITES.MUTE;

  return (
    <button
      className="sound-toggle"
      onClick={onToggle}
      aria-label={enabled ? 'Mute sound' : 'Unmute sound'}
      title={enabled ? 'Sound on' : 'Sound off'}
    >
      <SpriteImg
        sheet={SHEET_URL}
        sheetW={SHEET_W}
        sheetH={SHEET_H}
        {...sprite}
        displayH={50}
      />
    </button>
  );
}
