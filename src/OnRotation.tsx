import { useEffect, useRef, useState } from 'react';
import type { Preview } from '../api/previews';

const search = (title: string, artist: string) =>
  `https://music.apple.com/us/search?term=${encodeURIComponent(`${title} ${artist}`)}`;

// Shown right away, and kept if the previews cannot load. Same order as api/previews.ts.
const TRACKS: Preview[] = [
  ['Anthem, Pt. 2', 'Blink-182'],
  ['Oldies Station', 'Twenty One Pilots'],
  ['Fast in My Car', 'Paramore'],
  ["You're So Last Summer", 'Taking Back Sunday'],
  ['Dust Bowl Dance', 'Mumford & Sons'],
].map(([title, artist]) => ({ title, artist, previewUrl: null, storeUrl: search(title, artist) }));

const BARS = Array.from({ length: 32 }, (_, i) => ({
  animationDuration: `${(0.42 + ((i * 7) % 11) * 0.055).toFixed(2)}s`,
  animationDelay: `-${(((i * 13) % 17) * 0.09).toFixed(2)}s`,
}));

export function OnRotation() {
  const audio = useRef<HTMLAudioElement>(null);
  const [tracks, setTracks] = useState(TRACKS);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/previews', { signal: ctrl.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Preview[]>) : Promise.reject(new Error(String(r.status)))))
      .then((list) => list.length === TRACKS.length && setTracks(list))
      .catch(() => {}); // The Apple Music links still work without previews.
    return () => ctrl.abort();
  }, []);

  // Only ever called from a click, so browsers allow the sound.
  const toggle = (i: number) => {
    const el = audio.current;
    if (!el) return;
    if (i === current && playing) return el.pause();
    const url = tracks[i].previewUrl;
    setCurrent(i);
    if (!url) return el.pause();
    if (el.src !== url) el.src = url;
    el.play().catch(() => setPlaying(false));
  };

  const track = tracks[current];
  const stop = () => setPlaying(false);

  return (
    <div className="play">
      {/* The equalizer follows the audio events, so it only moves while sound is playing. */}
      <audio ref={audio} preload="none" onPlaying={() => setPlaying(true)} onPause={stop} onWaiting={stop} onEnded={stop} onError={stop} />
      <div className="now">
        <div>
          <div className="art1" aria-live="polite">{track.title}</div>
          <div className="by">{track.artist}</div>
          {/* Swap this for Apple's official badge before launch: https://toolbox.marketingtools.apple.com */}
          <a href={track.storeUrl} target="_blank" rel="noopener">Listen on Apple Music</a>
        </div>
        <button
          type="button"
          className="pp"
          disabled={!track.previewUrl}
          onClick={() => toggle(current)}
          aria-label={playing ? `Pause ${track.title}` : `Play a preview of ${track.title}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="#111111" aria-hidden="true">
            <path d={playing ? 'M3 2h4v14H3zM11 2h4v14h-4z' : 'M4 1.5l12 7.5-12 7.5z'} />
          </svg>
        </button>
      </div>
      <div className={`wave${playing ? ' on' : ''}`} aria-hidden="true">
        {BARS.map((style, i) => <i key={i} style={style} />)}
      </div>
      <ol className="trks">
        {tracks.map((t, i) => (
          <li key={t.title}>
            <button type="button" className="trk" aria-pressed={i === current} onClick={() => toggle(i)}>
              <span className="no">{`0${i + 1}`}</span>
              <span className="nm2">{t.title}<small>{t.artist}</small></span>
              {i === current && (
                <span className={`eq${playing ? ' on' : ''}`} aria-hidden="true"><i /><i /><i /><i /><i /></span>
              )}
            </button>
          </li>
        ))}
      </ol>
      <p className="cred">Previews provided courtesy of iTunes</p>
    </div>
  );
}
