/**
 * Renders a cropped region of a sprite sheet using CSS background-image.
 * Pass either displayH OR displayW; the other dimension is computed from the
 * sprite's natural aspect ratio. Omit both to use the natural sprite size.
 */
export default function SpriteImg({
  sheet,          // URL of the sprite sheet
  sheetW,         // natural width of the sheet (px)
  sheetH,         // natural height of the sheet (px)
  x, y, w, h,    // sprite region inside the sheet (natural px)
  displayW,
  displayH,
  className = '',
  style = {},
  'aria-label': ariaLabel = '',
}) {
  const scale  = displayH ? displayH / h : displayW ? displayW / w : 1;
  const outW   = displayW ?? Math.round(w * scale);
  const outH   = displayH ?? Math.round(h * scale);
  const bgW    = Math.round(sheetW * scale);
  const bgH    = Math.round(sheetH * scale);
  const bgX    = -Math.round(x * scale);
  const bgY    = -Math.round(y * scale);

  return (
    <span
      className={`sprite-img${className ? ' ' + className : ''}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel || undefined}
      style={{
        display: 'inline-block',
        flexShrink: 0,
        width: outW,
        height: outH,
        backgroundImage: `url("${sheet}")`,
        backgroundSize: `${bgW}px ${bgH}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
        backgroundRepeat: 'no-repeat',
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
}
