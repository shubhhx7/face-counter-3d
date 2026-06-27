import { ASSETS } from '../assets';

export default function ShapeDisplay({ shape, bouncing }) {
  return (
    <div className="shape-container">
      <img
        src={ASSETS.shapes[shape.id]}
        alt={`A 3D ${shape.name}`}
        className={`shape-img${bouncing ? ' bouncing' : ''}`}
        draggable={false}
      />
    </div>
  );
}
