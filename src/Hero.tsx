import { useLayoutEffect, useRef, type CSSProperties } from 'react';

const WORDS = ['Travis', 'Amaral'];

/**
 * The oversized name. It measures itself so it always spans its column edge to edge,
 * and says when the fonts are in so the intro can start with the name at its final size.
 */
export function Hero({ modern, onReady }: { modern: boolean; onReady: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useLayoutEffect(() => {
    const el = ref.current;
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      readyRef.current();
    };
    // Never hold the page back for long, even if a font is slow.
    const late = setTimeout(go, 1200);
    if (!el || !modern) {
      document.fonts.ready.then(go);
      return () => clearTimeout(late);
    }
    const fit = () => {
      const size = parseFloat(getComputedStyle(el).fontSize);
      const width = el.parentElement!.getBoundingClientRect().width;
      const words = [...el.querySelectorAll('.w')].map((w) => {
        const l = w.querySelectorAll('.l');
        return [l[0].getBoundingClientRect(), l[l.length - 1].getBoundingClientRect()] as const;
      });
      const stacked = words[1][0].left < words[0][1].left;
      const text = stacked
        ? Math.max(...words.map(([a, b]) => b.right - a.left))
        : words[1][1].right - words[0][0].left;
      if (!size || !width || !text) return;
      // The extra covers the side bearing that the negative margin trims.
      const next = size * (width / text) * (stacked ? 1.015 : 1.007);
      if (Math.abs(next - size) > 0.5) el.style.setProperty('--fit', `${next.toFixed(2)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el.parentElement!);
    document.fonts.ready.then(() => {
      fit();
      requestAnimationFrame(go);
    });
    document.fonts.addEventListener('loadingdone', fit);
    return () => {
      clearTimeout(late);
      ro.disconnect();
      document.fonts.removeEventListener('loadingdone', fit);
    };
  }, [modern]);

  return (
    <div className="nm">
      <h1 ref={ref} className="name" aria-label="Travis Amaral">
        {WORDS.map((word, w) => (
          <span key={word} className="w" aria-hidden="true" style={{ '--d': `${w * 140}ms` } as CSSProperties}>
            {[...word].map((letter, i) => (
              <span key={i} className="l" style={{ '--n': w * 6 + i } as CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </h1>
    </div>
  );
}
