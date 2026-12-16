import { useLayoutEffect, useRef } from 'react';

const WORDS = ['Travis', 'Amaral'];

/** The oversized name. It measures itself so it always spans its column edge to edge. */
export function Hero({ run, modern }: { run: number; modern: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !modern) return;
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
    document.fonts.ready.then(fit);
    document.fonts.addEventListener('loadingdone', fit);
    return () => {
      ro.disconnect();
      document.fonts.removeEventListener('loadingdone', fit);
    };
  }, [modern]);

  return (
    <div className="nm">
      {/* Alternating go1 and go2 restarts the letter animation. */}
      <h1 ref={ref} className={`name go${run % 2 ? 1 : 2}`} aria-label="Travis Amaral">
        {WORDS.map((word, w) => (
          <span key={word} className="w" aria-hidden="true">
            {[...word].map((letter, i) => (
              <span key={i} className="l" style={{ animationDelay: `${(w * 6 + i) * 45}ms` }}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </h1>
    </div>
  );
}
