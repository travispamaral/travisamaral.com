// api/previews.ts: Vercel function. Looks up Apple's 30 second previews for the On Rotation player.
// Only track info and preview URLs are cached here. The audio itself always streams from Apple.

const TRACKS = [
  { artist: 'Blink-182', titles: ['Anthem, Pt. 2', 'Anthem Part Two', 'Anthem, Pt. Two'] },
  { artist: 'Twenty One Pilots', titles: ['Oldies Station'] },
  { artist: 'Paramore', titles: ['Fast in My Car'] },
  { artist: 'Taking Back Sunday', titles: ["You're So Last Summer"] },
  { artist: 'Mumford & Sons', titles: ['Dust Bowl Dance'] },
];

type Song = { artistName?: string; trackName?: string; previewUrl?: string; trackViewUrl?: string };
export type Preview = { title: string; artist: string; previewUrl: string | null; storeUrl: string };

// Ignore case, punctuation and tags like "(Remastered)" so album variants still match.
const norm = (s = '') =>
  s.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
const isLive = (s = '') => /\b(live|acoustic|demo|karaoke)\b/i.test(s);

async function find({ artist, titles }: (typeof TRACKS)[number]): Promise<Preview> {
  const fallback: Preview = {
    title: titles[0],
    artist,
    previewUrl: null,
    storeUrl: `https://music.apple.com/us/search?term=${encodeURIComponent(`${titles[0]} ${artist}`)}`,
  };
  for (const title of titles) {
    const q = new URLSearchParams({ term: `${artist} ${title}`, country: 'us', media: 'music', entity: 'song', limit: '25' });
    try {
      const res = await fetch(`https://itunes.apple.com/search?${q}`, { signal: AbortSignal.timeout(5000) });
      if (!res.ok) continue;
      const { results = [] } = (await res.json()) as { results?: Song[] };
      const hit = results.find(
        (r) =>
          r.previewUrl &&
          norm(r.artistName) === norm(artist) &&
          titles.some((t) => norm(t) === norm(r.trackName)) &&
          !isLive(r.trackName),
      );
      if (hit) return { ...fallback, previewUrl: hit.previewUrl!, storeUrl: hit.trackViewUrl ?? fallback.storeUrl };
    } catch {
      // Timed out or unreachable: try the next spelling, then fall back to a plain link.
    }
  }
  return fallback;
}

export async function GET() {
  const tracks = await Promise.all(TRACKS.map(find));
  const complete = tracks.every((t) => t.previewUrl);
  return Response.json(tracks, {
    headers: {
      // A full result is cached for a day. A partial one is retried after five minutes.
      'Cache-Control': `public, s-maxage=${complete ? 86400 : 300}, stale-while-revalidate=${complete ? 604800 : 60}`,
    },
  });
}
