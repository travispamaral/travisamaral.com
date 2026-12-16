import hdEditor from './assets/shots/hd-editor.webp';
import hdHub from './assets/shots/hd-hub.webp';
import nbDash from './assets/shots/nb-dash.webp';
import nbInvoice from './assets/shots/nb-invoice.webp';
import nbList from './assets/shots/nb-list.webp';
import sbCreate from './assets/shots/sb-create.webp';
import sbMain from './assets/shots/sb-main.webp';
import sbRunning from './assets/shots/sb-running.webp';
import shopCart from './assets/shots/shop-cart.webp';
import shopFeed from './assets/shots/shop-feed.webp';
import shopOrders from './assets/shots/shop-orders.webp';
import shopTrack from './assets/shots/shop-track.webp';
import ttBoard from './assets/shots/tt-board.webp';
import ttHome from './assets/shots/tt-home.webp';
import ttPhone from './assets/shots/tt-phone.webp';

export const EMAIL = 'travispamaral@gmail.com';
export const GITHUB = 'https://github.com/travispamaral';
export const LINKEDIN = 'https://www.linkedin.com/in/travis-amaral-42383222';

export const ACCENTS = [
  { hex: '#1D4ED8', name: 'Classic Web Blue' },
  { hex: '#1E4D3B', name: 'Pine Green' },
  { hex: '#9333EA', name: 'TinyTasks Purple' },
];

export type Build = {
  name: string;
  line: string;
  pills: string[];
  story: string;
  /** Describes the drawing, which is shown when there are no screenshots. */
  alt: string;
  link?: { href: string; text: string };
  shots?: { src: string; alt: string }[];
};

export const BUILDS: Build[] = [
  {
    name: 'TinyTasks',
    line: 'Picture chore chart for kids',
    pills: ['iPad', 'iPhone', 'App Store'],
    story:
      'A picture chore chart for the iPad you already own, so kids can run their own morning before they can read. Parents check in and add tasks from their iPhone, and it is live on the App Store now.',
    alt: 'Illustration of a tablet showing four picture chore cards, two of them checked off',
    link: { href: 'https://tinytasks.co', text: 'Visit tinytasks.co' },
    shots: [
      { src: ttBoard, alt: 'The TinyTasks board on iPad, with picture cards to do and a column of finished ones' },
      { src: ttHome, alt: 'The TinyTasks parent home screen on iPad, with tasks and events for three kids' },
      { src: ttPhone, alt: 'Two TinyTasks iPhone screens for parents, with progress for each kid' },
    ],
  },
  {
    name: 'Shop App @ Shopify',
    line: 'Cross-platform UI at the day job',
    pills: ['iOS', 'Android', 'AI workflows'],
    story:
      'My day job is cross-platform UI for the Shop app, including reusable systems for shopping events. I also build AI workflows that help the work move faster.',
    alt: 'Illustration of two phones, one with a shopping feed and one tracking an order',
    shots: [
      { src: shopFeed, alt: 'The Shop app home feed, with Deals, Following and Minis shortcuts' },
      { src: shopTrack, alt: 'Live order tracking on a map in the Shop app' },
      { src: shopCart, alt: 'A saved cart in the Shop app, ready to check out' },
      { src: shopOrders, alt: 'Three orders with delivery progress in the Shop app' },
    ],
  },
  {
    name: 'Frame',
    line: "Scanner and wall frame for kids' art",
    pills: ['Web', 'iPad'],
    story:
      'Kids make a lot of art, and the fridge is only so big. Frame scans a drawing in the browser, flattens it, fixes the lighting, and shows it off on an iPad on the wall.',
    alt: "Illustration of a child's drawing of a house in a green frame, with scan marks at the corners",
  },
  {
    name: 'SimBar',
    line: 'iOS simulators in the menu bar',
    pills: ['macOS', 'SwiftUI', 'Open source'],
    story:
      'A native, open source menu bar app that shows which iOS simulators are running and how much disk space they are eating. Boot, focus, clone or bulk delete them without digging through Xcode.',
    alt: 'Illustration of a dark menu bar panel listing iOS simulators, with two of them live',
    link: { href: 'https://github.com/travispamaral/SimBar', text: 'View on GitHub' },
    shots: [
      { src: sbMain, alt: 'The SimBar panel, with totals for running simulators and disk space above a list grouped by iOS version' },
      { src: sbRunning, alt: 'A closer look at SimBar, with two live simulators and a Shutdown All button' },
      { src: sbCreate, alt: 'The SimBar panel for creating a new simulator, with name, device and runtime' },
    ],
  },
  {
    name: 'Nextbooks',
    line: 'Invoices and quotes for freelancers',
    pills: ['Web'],
    story:
      'Invoicing and quoting for freelancers, with an editorial neo-brutalist look. I have been freelancing since 2010, so I know this paperwork well.',
    alt: 'Illustration of a bold, thick-bordered invoice on a yellow background',
    shots: [
      { src: nbDash, alt: 'The invoicing dashboard with sample billing totals and a monthly revenue chart' },
      { src: nbList, alt: 'A list of sample invoices with client, date, status and total' },
      { src: nbInvoice, alt: 'A sample invoice for a made-up coffee shop, with line items' },
    ],
  },
  {
    name: 'Hub Deck',
    line: 'A Nest Hub turned stream deck',
    pills: ['Google Nest Hub', 'macOS', 'Open source'],
    story:
      'A Google Nest Hub turned into a touch stream deck for my Mac, with live tiles for mic, volume and battery plus one-tap apps and links. I arrange the squares in a drag-and-drop editor, and it only wakes up when my desk monitor is connected.',
    alt: 'Illustration of a smart display on a desk showing eight colorful touch buttons',
    link: { href: 'https://github.com/travispamaral/hub-deck', text: 'View on GitHub' },
    shots: [
      { src: hdHub, alt: 'Hub Deck on a Nest Hub, with a grid of live info tiles, app buttons and shortcuts' },
      { src: hdEditor, alt: 'The Hub Deck editor, with a list of actions beside a preview of the touch grid' },
    ],
  },
];
