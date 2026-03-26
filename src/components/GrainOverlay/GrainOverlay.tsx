import './GrainOverlay.css';

export default function GrainOverlay() {
  return (
    <div className="grain" aria-hidden="true">
      <svg width="0" height="0">
        <filter id="grain-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
      </svg>
    </div>
  );
}
