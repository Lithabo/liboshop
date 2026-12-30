"use client";
import { useEffect, useRef, useState } from 'react';
// One tap glides to the top. Holding it scrolls up until released.
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const timer = useRef(0), frame = useRef(0), held = useRef(false);
  const stop = () => { clearTimeout(timer.current); cancelAnimationFrame(frame.current); };
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); stop(); };
  }, []);
  const down = e => {
    if (e.button) return;
    stop(); held.current = false;
    timer.current = setTimeout(() => {
      held.current = true;
      let speed = 5;
      const step = () => { window.scrollBy({ top: -speed, behavior: 'instant' }); speed = Math.min(24, speed + 0.15); if (window.scrollY > 0) frame.current = requestAnimationFrame(step); };
      step();
    }, 300);
  };
  const click = () => {
    stop();
    if (held.current) { held.current = false; return; }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' });
  };
  return <button type="button" className={'totop' + (show ? ' on' : '')} aria-label="Back to top" tabIndex={show ? 0 : -1}
    onPointerDown={down} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={e => e.preventDefault()} onClick={click}>
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
  </button>;
}
