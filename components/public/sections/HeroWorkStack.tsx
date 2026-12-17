'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { FACE_ORDER, Face } from './hero-stack/HeroStackFaces';

const AUTOPLAY_MS = 3000;
/** Card width as a share of the stage width. */
const CARD_WIDTH = 0.86;
/** Design width of a card face (faces are drawn at 1280x800 and scaled down). */
const FACE_W = 1280;
/** Cards visible behind the front one; the rest wait out of sight at the back. */
const VISIBLE_BEHIND = 5;

/** Slot of card k when `active` is in front: -1 has just left, 0 is the front, higher is further back. */
function slotOf(k: number, active: number, n: number) {
  return ((((k - active + 1) % n) + n) % n) - 1;
}

function poseFor(k: number, active: number, hover: number, n: number): CSSProperties {
  const s = slotOf(k, active, n);
  let y = s < 0 ? 60 : -s * 13;
  let scale = s < 0 ? 1 : 1 - s * 0.045;
  let rot = s <= 0 ? 0 : 11;
  let opacity = s < 0 || s > VISIBLE_BEHIND ? 0 : 1;
  const shade = s > 0 ? Math.min(0.5, s * 0.1) : 0;

  if (hover >= 0) {
    const hs = slotOf(hover, active, n);
    if (k === hover) {
      // the hovered card turns to face you and lifts a little
      rot = 0;
      y -= 6;
      scale += 0.03;
    } else if (s >= 0 && s < hs) {
      // cards in front of it slide down out of the way
      y += 62;
      opacity = 0;
    }
  }

  return {
    transform: `translate(-50%, ${y}%) scale(${scale}) rotateX(${-rot}deg)`,
    opacity,
    zIndex: k === hover ? 50 : 40 - s,
    visibility: opacity === 0 ? 'hidden' : 'visible',
    ['--stack-shade' as string]: k === hover ? 0 : shade,
  };
}

export default function HeroWorkStack() {
  const n = FACE_ORDER.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(-1);

  // scale the 1280px-wide faces to the card width
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const size = () =>
      stage.style.setProperty('--cs-k', String((stage.clientWidth * CARD_WIDTH) / FACE_W));
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);

  // auto-advance every 3 seconds while nobody is hovering a card
  useEffect(() => {
    if (hover >= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [hover, next]);

  return (
    <div className="w-full">
      <div
        ref={stageRef}
        className="relative aspect-square w-full [perspective:1200px] [perspective-origin:50%_0%]"
        aria-hidden="true"
      >
        {FACE_ORDER.map((kind, k) => (
          <div
            key={kind}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(k)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(-1)}
            className="hero-stack-card absolute left-1/2 top-[40%] aspect-[16/10] overflow-hidden rounded-lg bg-[#161616] shadow-[0_-1px_0_rgba(255,255,255,0.06),0_24px_60px_-28px_rgba(0,0,0,0.95)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-origin:50%_100%] motion-reduce:transition-none"
            style={{ width: `${CARD_WIDTH * 100}%`, ...poseFor(k, active, hover, n) }}
          >
            <Face kind={kind} />
          </div>
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {FACE_ORDER.map((kind, k) => (
          <button
            key={kind}
            type="button"
            aria-label={`Show design ${k + 1} of ${n}`}
            onClick={() => setActive(k)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              k === active ? 'w-5 bg-brand' : 'w-1.5 bg-white/25 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
