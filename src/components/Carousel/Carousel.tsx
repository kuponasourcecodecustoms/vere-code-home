import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import './Carousel.css';

interface CarouselProps {
  /** Accessible name for the carousel, e.g. "Certifications". */
  label: string;
  children: ReactNode;
}

/** A scroll-snap carousel: swipe or scroll natively, or use the previous/next buttons. */
export default function Carousel({ label, children }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = slide ? slide.offsetWidth + gap : track.clientWidth;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * step, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul className="carousel__track" ref={trackRef} onScroll={update} tabIndex={0}>
        {Children.map(children, (child) => (
          <li className="carousel__slide">{child}</li>
        ))}
      </ul>
      <div className="carousel__controls">
        <button type="button" className="carousel__button" onClick={() => move(-1)} disabled={!canPrev} aria-label="Previous">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" className="carousel__button" onClick={() => move(1)} disabled={!canNext} aria-label="Next">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
