import { useEffect, useRef, useState } from 'react';
import { BUILDS } from './content';

type Props = { index: number | null; onChange: (index: number | null) => void };

export function ProjectDialog({ index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [shot, setShot] = useState(0);
  const open = index !== null;
  const i = index ?? 0;
  const build = BUILDS[i];

  useEffect(() => {
    const el = ref.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
  }, [open]);

  useEffect(() => setShot(0), [index]);

  const go = (n: number) => {
    setShot(0);
    onChange((i + n + BUILDS.length) % BUILDS.length);
  };
  const current = build.shots?.[shot] ?? build.shots?.[0];

  return (
    <dialog
      ref={ref}
      className={`dlg${build.shots ? ' sh' : ''}`}
      aria-labelledby="dlg-t"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
    >
      <div className="bar0">
        <span>{`0${i + 1} / 0${BUILDS.length}`}</span>
        <button type="button" className="x" aria-label="Close" onClick={() => ref.current?.close()}>
          <svg width="16" height="16" viewBox="0 0 16 16" stroke="#111111" strokeWidth="2" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg>
        </button>
      </div>
      <div className="bod">
        <div className="pv">
          {build.shots && current ? (
            <>
              <img className="big" src={current.src} alt={current.alt} width={1269} height={952} />
              <div className="ths" role="group" aria-label="Screenshots">
                {build.shots.map((s, n) => (
                  <button key={s.src} type="button" aria-pressed={s === current} aria-label={`Screenshot ${n + 1}`} onClick={() => setShot(n)}>
                    <img src={s.src} alt="" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label={build.alt}><use href={`#m${i + 1}`} /></svg>
          )}
        </div>
        <div className="tx">
          <h3 id="dlg-t">{build.name}</h3>
          <div className="pills">{build.pills.map((p) => <span key={p} className="pill">{p}</span>)}</div>
          <p>{build.story}</p>
          {build.link && <div><a className="go" href={build.link.href} target="_blank" rel="noopener">{build.link.text}</a></div>}
          <div className="nav2">
            <button type="button" onClick={() => go(-1)}>Previous</button>
            <button type="button" onClick={() => go(1)}>Next</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
