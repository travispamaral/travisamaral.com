import { useState } from 'react';
import { ACCENTS } from './content';

type Props = {
  modern: boolean;
  setModern: (modern: boolean) => void;
  accent: string;
  setAccent: (hex: string) => void;
  round: boolean;
  setRound: (round: boolean) => void;
  replay: () => void;
};

/** Design panel for live testing. Shown only when the URL has ?tweaks. */
export function Tweaks({ modern, setModern, accent, setAccent, round, setRound, replay }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <aside className={`twk${open ? ' op' : ''}`} aria-label="Tweaks">
      <button type="button" className="h" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>Tweaks</span>
        <svg width="14" height="14" viewBox="0 0 14 14" stroke="#FFFFFF" strokeWidth="2" fill="none" aria-hidden="true"><path d="M2 9l5-5 5 5" /></svg>
      </button>
      {open && (
        <div className="bx">
          <div>
            <div className="lb">Mode</div>
            <div className="sg">
              <button type="button" aria-pressed={modern} onClick={() => setModern(true)}>2026 Modern</button>
              <button type="button" aria-pressed={!modern} onClick={() => setModern(false)}>2006 Tribute</button>
            </div>
          </div>
          <div>
            <div className="lb">Link accent</div>
            <div className="sw">
              {ACCENTS.map((a) => (
                <button key={a.hex} type="button" aria-pressed={a.hex === accent} onClick={() => setAccent(a.hex)}>
                  <i style={{ background: a.hex }} />{a.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="lb">Card corners</div>
            <div className="sg">
              <button type="button" aria-pressed={!round} onClick={() => setRound(false)}>Sharp</button>
              <button type="button" aria-pressed={round} onClick={() => setRound(true)}>Slightly rounded</button>
            </div>
          </div>
          <button type="button" className="re" onClick={replay}>Replay hero animation</button>
        </div>
      )}
    </aside>
  );
}
