import './Trace.css';

/** Decorative circuit-trace artwork. Draws itself once on page load. */
export default function Trace() {
  return (
    <svg className="trace" viewBox="0 0 320 340" aria-hidden="true" focusable="false">
      <g className="trace__lines" fill="none" strokeWidth="2" strokeLinejoin="round">
        <path pathLength="1" d="M0 60 H120 L160 100 H300" />
        <path pathLength="1" d="M0 170 H90 L130 130 H220 L260 170 H300" />
        <path pathLength="1" d="M0 280 H200 L240 240 H300" />
      </g>
      <g className="trace__pads" fill="none" strokeWidth="3">
        <circle cx="310" cy="100" r="9" />
        <circle cx="310" cy="170" r="9" />
        <circle cx="310" cy="240" r="9" />
      </g>
    </svg>
  );
}
