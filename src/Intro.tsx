import { useLayoutEffect, useRef } from 'react';

const NAME = [
  ['T', 'r', 'a', 'v', 'i', 's'],
  ['A', 'm', 'a', 'r', 'a', 'l'],
];
const IN = 'cubic-bezier(.16,1,.3,1)';
const SWAP = 'cubic-bezier(.76,0,.24,1)';
const DROP = 'cubic-bezier(.7,0,.84,0)';

/**
 * Full-screen opener for the 2027 look. The name rises in, every letter but T and A drops
 * away, TA slides together and flies into the header logo while the panel wipes up.
 * It waits for the fonts and the portrait first, so the page never shows half loaded.
 */
export function Intro({ image, onReveal, onDone }: { image: string; onReveal: () => void; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current!;
    const panel = root.querySelector<HTMLElement>('.ipanel')!;
    const word = root.querySelector<HTMLElement>('.iname')!;
    const letters = [...root.querySelectorAll<HTMLElement>('.il')];
    const keep = letters.filter((l) => l.classList.contains('k'));
    const drop = letters.filter((l) => !l.classList.contains('k'));
    const tags = [...root.querySelectorAll<HTMLElement>('.itag')];
    const running: Animation[] = [];
    let stopped = false;
    let revealed = false;
    const play = (el: Element, frames: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(frames, { fill: 'both', ...o });
      running.push(a);
      return a.finished.catch(() => undefined);
    };
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      onReveal();
    };
    const finish = () => {
      if (stopped) return;
      stopped = true;
      reveal();
      onDone();
    };

    // Everything the first screen needs, with a cap so a slow network never traps anyone.
    const img = new Image();
    img.src = image;
    const loaded = Promise.race([
      Promise.all([document.fonts.ready, img.decode().catch(() => undefined)]),
      wait(2500),
    ]);

    (async () => {
      await document.fonts.ready;
      letters.forEach((l, i) =>
        play(l, [{ transform: 'translateY(130%)' }, { transform: 'none' }], { duration: 750, delay: i * 32, easing: IN }));
      tags.forEach((t, i) =>
        play(t, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 250 + i * 90, easing: IN }));
      await Promise.all([wait(750 + letters.length * 32 + 120), loaded]);
      if (stopped) return;

      drop.forEach((l, i) =>
        play(l, [{ transform: 'none' }, { transform: 'translateY(130%)' }], { duration: 420, delay: i * 22, easing: DROP }));
      tags.forEach((t) => play(t, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-out' }));
      await wait(420 + drop.length * 22 - 140);
      if (stopped) return;

      // Slide the two words together so T and A meet as "TA".
      const [w1, w2] = [...root.querySelectorAll<HTMLElement>('.iw')];
      const [t, a] = keep;
      const tr = t.getBoundingClientRect();
      const ar = a.getBoundingClientRect();
      // Land "TA" centered on screen.
      const tuck = tr.width * 0.04;
      const left = (window.innerWidth - (tr.width + ar.width - tuck)) / 2;
      await Promise.all([
        play(w1, [{ transform: 'none' }, { transform: `translateX(${left - tr.left}px)` }], { duration: 650, easing: SWAP }),
        play(w2, [{ transform: 'none' }, { transform: `translateX(${left + tr.width - tuck - ar.left}px)` }], { duration: 650, easing: SWAP }),
      ]);
      if (stopped) return;

      // Fly TA onto the header logo while the panel wipes up.
      const mark = document.querySelector<HTMLElement>('.hd .mark');
      const wr = word.getBoundingClientRect();
      const midY = tr.top + tr.height / 2;
      word.style.transformOrigin = `${left - wr.left}px ${midY - wr.top}px`;
      let to = 'none';
      if (mark) {
        const mr = mark.getBoundingClientRect();
        const s = parseFloat(getComputedStyle(mark).fontSize) / parseFloat(getComputedStyle(word).fontSize);
        to = `translate(${mr.left - left}px, ${mr.top + mr.height / 2 - midY}px) scale(${s})`;
      }
      reveal();
      await Promise.all([
        play(word, [{ transform: 'none', color: '#FFFFFF' }, { transform: to, color: 'var(--ink)' }], { duration: 850, easing: SWAP }),
        play(panel, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 850, delay: 60, easing: SWAP }),
      ]);
      finish();
    })();

    return () => {
      stopped = true;
      running.forEach((a) => a.cancel());
    };
    // Runs once, on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="intro" ref={ref} aria-hidden="true" onClick={() => ref.current && (ref.current.style.display = 'none', onReveal(), onDone())}>
      <div className="ipanel" />
      <span className="itag t1">Senior Product &amp; UI Engineer</span>
      <span className="itag t2">Monterey, CA</span>
      <span className="itag t3">Building websites since 2012</span>
      <div className="iname">
        {NAME.map((w, wi) => (
          <span key={wi} className="iw">
            {w.map((c, i) => (
              <span key={i} className={`il${i === 0 ? ' k' : ''}`}>{c}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
