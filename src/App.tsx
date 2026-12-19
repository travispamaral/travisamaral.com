import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type FormEvent } from 'react';
import mocks from './assets/mocks.svg?raw';
import camping from './assets/photos/camping.webp';
import desk from './assets/photos/desk.webp';
import family from './assets/photos/family.webp';
import portrait from './assets/photos/portrait.webp';
import coffee from './assets/photos/coffee.webp';
import { BUILDS, GITHUB, LINKEDIN } from './content';
import { Hero } from './Hero';
import { Intro } from './Intro';
import { OnRotation } from './OnRotation';
import { ProjectDialog } from './ProjectDialog';
import { Tweaks } from './Tweaks';

const showTweaks = new URLSearchParams(window.location.search).has('tweaks');
const [year, month, day] = __BUILD_DATE__.split('-');

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">{children}</a>
);

const Icon = ({ children }: { children: ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#003399" strokeWidth="1.6" aria-hidden="true">{children}</svg>
);

/** Text that only one of the two looks shows. o26 is hidden in 2006, and o6 is hidden in 2026. */
const Swap = ({ now, then }: { now: string; then: string }) => (
  <><span className="o26">{now}</span><span className="o6">{then}</span></>
);

const DETAILS = [
  ['Location', 'Monterey, CA'],
  ['Day Job', 'Senior Engineer @ Shopify'],
  ['Off the Clock', 'Drums since age 10, camping, dad life, hanging with friends'],
  ['Fuel', 'Latte - Cat and Cloud Coffee'],
  ['Rule of Thumb', 'CSS > JS, leave it cleaner than you found it'],
];

// Bars run on a 2010 to 2027 scale. No end year means the job is current.
const JOBS: { years: string; from: number; to?: number; company: ReactNode; role: ReactNode }[] = [
  { years: '2020-Present', from: 2020, company: 'Shopify', role: <>Senior Engineer, now on the <Out href="https://shop.com">Shop app</Out></> },
  { years: '2017-2020', from: 2017, to: 2020, company: 'Kong', role: <>Senior Software Engineer, including <Out href="https://konghq.com">konghq.com</Out> and <Out href="https://konghq.com/products/kong-konnect">Konnect</Out></> },
  { years: '2013-2017', from: 2013, to: 2017, company: <Out href="https://www.zookacreative.com/">Zooka Creative</Out>, role: 'Lead Developer & Operations, including work for Purex, Oberto and Yahoo' },
  { years: '2010-Present', from: 2010, company: 'Freelance', role: <>Including <Out href="https://asb.beer">Alvarado Street Brewery</Out> and <Out href="https://www.coverdash.com/">Coverdash</Out></> },
];

const PHOTOS = [
  { src: desk, alt: "Travis's desk, with a big monitor, a small keyboard and a colorful desk mat", caption: 'The desk', pos: '50% 55%' },
  { src: coffee, alt: 'A takeaway coffee cup held up on a sunny street in Copenhagen', caption: 'Travel', pos: '50% 60%' },
  { src: camping, alt: 'The trailer parked at a campsite under tall redwoods', caption: 'Camping', pos: '40% 50%' },
  { src: family, alt: 'Travis, his wife and their two daughters on a tree-lined dirt path', caption: 'The family', pos: '50% 78%' },
];

export function App() {
  const [modern, setModernState] = useState(true);
  const [accent, setAccent] = useState('#1E4D3B');
  const [round, setRound] = useState(false);
  const [run, setRun] = useState(1);
  // The intro waits for the fonts, so the name is sized before it shows.
  const [ready, setReady] = useState(false);
  const [fonted, setFonted] = useState(false);
  // The opener plays once, on a fresh load of the 2027 look, unless motion is turned down.
  const [intro, setIntro] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const introRef = useRef(intro);
  introRef.current = intro;
  useEffect(() => {
    if (fonted && !introRef.current) setReady(true);
  }, [fonted]);
  const [wipe, setWipe] = useState(0);
  const [project, setProject] = useState<number | null>(null);
  const [note, setNote] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const replay = () => {
    setRun((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const setModern = (next: boolean) => {
    if (next === modern) return;
    setModernState(next);
    setWipe((n) => n + 1);
    replay();
  };
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.append('access_key', import.meta.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? '');
    data.append('from_name', 'Website Submission');
    data.append('subject', 'New Submission from travisamaral.com');
    setNote('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      setNote(json.success ? 'sent' : 'error');
    } catch {
      setNote('error');
    }
  };

  return (
    <div className={`ta ${modern ? 'y26' : 'y06'}${ready ? ` in${run % 2 ? 1 : 2}` : ' wait'}${intro ? ' opening' : ''}`} style={{ '--accent': accent, '--r': round ? '10px' : '0px' } as CSSProperties}>
      <div style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: mocks }} />

      <header className="hd">
        <div className="mark">TA<small className="o6">a place for front ends</small></div>
        <div className="tog" role="group" aria-label="Pick a year">
          <button type="button" aria-pressed={modern} onClick={() => setModern(true)}>2027</button>
          <button type="button" aria-pressed={!modern} onClick={() => setModern(false)}>2007</button>
        </div>
        <nav aria-label="Contact">
          <a href="#note">Email</a><Out href={GITHUB}>GitHub</Out><Out href={LINKEDIN}>LinkedIn</Out>
        </nav>
      </header>

      <main>
        <div className="cl">
          <Hero modern={modern} onReady={() => setFonted(true)} />
          <div className="strip"><span>Senior Product &amp; UI Engineer · Monterey, CA</span><span>Shipping since the MySpace days</span></div>

          <section className="me" aria-label="Portrait">
            <img className="slot" src={portrait} alt="Travis smiling outdoors in a tan overshirt" style={{ width: '100%', height: 'auto', aspectRatio: '4 / 5' }} width={640} height={800} fetchPriority="high" decoding="async" />
            <div className="say06 o6">
              <span className="on6"><i />Online Now!</span><span><b>Mood:</b> building</span><span>"CSS &gt; JS"</span>
              <span><b>Last updated:</b><br />{`${month}/${day}/${year}`}</span>
            </div>
          </section>

          <section className="box o6">
            <h2>Contacting Travis</h2>
            <div className="ct">
              <a href="#note"><Icon><path d="M1.5 3.5h13v9h-13zM1.5 4l6.5 5 6.5-5" /></Icon>Send Message</a>
              <Out href={GITHUB}><Icon><path d="M5.5 4L1.500 8l4 4M10.500 4l4 4-4 4" /></Icon>View GitHub</Out>
              <Out href={LINKEDIN}><Icon><circle cx="8" cy="5" r="3" /><path d="M2 14.500c0-7 12-7 12 0" /></Icon>Add to LinkedIn</Out>
            </div>
          </section>
          <div className="url o6"><b>Travis's URL:</b><br />http://www.travisamaral.com</div>

          <section className="rot box" aria-labelledby="h-rot">
            <h2 id="h-rot"><span className="o6">Travis's </span>On Rotation</h2>
            <OnRotation />
          </section>

          <section className="det box" aria-labelledby="h-det">
            <h2 id="h-det"><span className="o6">Travis's </span>Details</h2>
            <dl className="spec">{DETAILS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>

          <section className="car box" aria-labelledby="h-car">
            <h2 id="h-car"><Swap now="Where I've worked" then="Travis's Companies" /></h2>
            <ol className="log">
              {JOBS.map((j) => (
                <li key={j.years}>
                  <span className="yr">{j.years}</span><span className="co">{j.company}</span><span className="ro">{j.role}</span>
                  <span className="bar" aria-hidden="true">
                    <i className={j.to ? undefined : 'acc'} style={{ left: `${((j.from - 2010) / 17) * 100}%`, right: `${j.to ? ((2027 - j.to) / 17) * 100 : 0}%` }} />
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="cr">
          <div className="net o6">Travis is in your extended network</div>
          <section className="bio box" aria-label="About">
            <h2 className="o6">Travis's Blurbs</h2>
            <div className="say">
              <h3 className="o6">About me:</h3>
              <p>I got into this by hacking HTML and CSS into MySpace profiles, and I never really stopped.</p>
              <p>By day I work on the Shop app at Shopify. After hours I ship small apps of my own.</p>
              <p>Away from the screen it's drums, camping, and spending time with friends and family.</p>
            </div>
          </section>

          <section className="bd box" id="builds" aria-labelledby="h-bd">
            <h2 id="h-bd"><span className="o6">Travis's </span>Top 6</h2>
            <p className="cnt o6">Travis has <b>6</b> builds.</p>
            <ul className="grid6">
              {BUILDS.map((b, i) => (
                <li key={b.name}>
                  <button type="button" className="tile" aria-haspopup="dialog" onClick={() => setProject(i)}>
                    <span className="art"><svg viewBox="0 0 480 320" aria-hidden="true"><use href={`#m${i + 1}`} /></svg></span>
                    <span className="meta"><span className="no">{`0${i + 1}`}</span><span className="tt">{b.name}</span><span className="ln">{b.line}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="pix box" aria-labelledby="h-pix">
            <h2 id="h-pix"><Swap now="Away from the keyboard, mostly" then="Travis's Pics" /></h2>
            <div className="strip4">
              {PHOTOS.map((p) => (
                <div key={p.caption}>
                  <img className="slot" src={p.src} alt={p.alt} loading="lazy" style={{ width: '100%', height: 340, objectPosition: p.pos }} />
                  <p className="cap">{p.caption}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="note box" id="note" aria-labelledby="h-note">
            <h2 id="h-note">Leave <span className="o6">Travis </span>a note</h2>
            <div className="in">
              <p>Got a project, a question, or a favorite old MySpace layout? Send me a note and I'll get back to you.</p>
              {note === 'sent' ? (
                <p className="sent" role="status">Thanks! Your note is on its way, and I'll get back to you soon.</p>
              ) : (
                <form className="nf" onSubmit={send}>
                  <label><span>Name</span><input name="name" required autoComplete="name" /></label>
                  <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
                  <label className="full"><span>Message</span><textarea name="message" required /></label>
                  <input className="bot" type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" />
                  <div className="go2 full">
                    <button type="submit" className="send" disabled={note === 'sending'}>{note === 'sending' ? 'Sending...' : 'Say hello'}</button>
                    {note === 'error' && <p className="err" role="alert">That didn't send. Try again in a minute.</p>}
                  </div>
                </form>
              )}
              <div className="foot">
                <ul><li><Out href={GITHUB}>GitHub</Out></li><li><Out href={LINKEDIN}>LinkedIn</Out></li></ul>
                <p className="stamp">&copy; 2027 Travis Amaral</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <ProjectDialog index={project} onChange={setProject} />
      {showTweaks && <Tweaks {...{ modern, setModern, accent, setAccent, round, setRound, replay }} />}
      {intro && modern && <Intro image={portrait} onReveal={() => setReady(true)} onDone={() => setIntro(false)} />}
      <div className={`wipe${wipe ? ` w${wipe % 2 ? 1 : 2}` : ''}`} aria-hidden="true" />
    </div>
  );
}
