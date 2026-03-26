import { useCursor } from '@/hooks/useCursor';
import './CustomCursor.css';

export default function CustomCursor() {
  const { x, y, ringX, ringY, isHovering, isTouch } = useCursor();

  if (isTouch) return null;

  return (
    <>
      <div
        className="cursor-dot"
        style={{
          transform: `translate(${x}px, ${y}px) scale(${isHovering ? 0 : 1})`,
        }}
      />
      <div
        className="cursor-ring"
        style={{
          transform: `translate(${ringX}px, ${ringY}px) scale(${isHovering ? 1.5 : 1})`,
        }}
      />
    </>
  );
}
