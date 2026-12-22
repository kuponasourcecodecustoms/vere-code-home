import { useCallback, useEffect, useRef, useState } from 'react';
import { circuit } from './circuitText';
import './Intro.css';

const DRAW_MS = 3600;
const HOLD_MS = 500;
const FADE_MS = 700;

interface IntroProps {
  onDone: () => void;
}

/** A current travels along a circuit trace that spells "Verecode", then the screen fades away. */
export default function Intro({ onDone }: IntroProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);
  const frame = useRef(0);
  const timers = useRef<number[]>([]);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const [drawn, setDrawn] = useState(false);
  const [fading, setFading] = useState(false);

  const stop = () => {
    cancelAnimationFrame(frame.current);
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const finish = useCallback(() => {
    stop();
    setFading(true);
    timers.current.push(window.setTimeout(() => onDoneRef.current(), FADE_MS));
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    const trail = trailRef.current;
    const head = headRef.current;
    if (!path || !trail || !head) return;

    const length = path.getTotalLength();
    trail.style.strokeDasharray = `${length}`;
    trail.style.strokeDashoffset = `${length}`;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / DRAW_MS, 1);
      trail.style.strokeDashoffset = `${length * (1 - progress)}`;
      const point = path.getPointAtLength(length * progress);
      head.setAttribute('cx', String(point.x));
      head.setAttribute('cy', String(point.y));

      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        head.style.opacity = '0';
        setDrawn(true);
        timers.current.push(window.setTimeout(finish, HOLD_MS));
      }
    };

    frame.current = requestAnimationFrame(tick);
    return stop;
  }, [finish]);

  const [startX, startY] = circuit.start;
  const [endX, endY] = circuit.end;

  return (
    <div className={`intro${fading ? ' intro--fading' : ''}`} role="status" aria-label="Loading Verecode">
      <svg className="intro__svg" viewBox={circuit.viewBox} aria-hidden="true" focusable="false">
        <path ref={pathRef} className="intro__base" d={circuit.d} fill="none" />
        <path ref={trailRef} className="intro__trail" d={circuit.d} fill="none" />
        <circle className="intro__pad intro__pad--lit" cx={startX} cy={startY} r="9" fill="none" />
        <circle className={`intro__pad${drawn ? ' intro__pad--lit' : ''}`} cx={endX} cy={endY} r="9" fill="none" />
        <circle ref={headRef} className="intro__head" cx={startX} cy={startY} r="6" />
      </svg>
      <button type="button" className="intro__skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}
