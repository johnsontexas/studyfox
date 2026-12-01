// StudyFox line icons: the website's own SVG set (js/icons.js) plus app-only drawings in the same
// style (24px grid, round 2px strokes, no fills), so the app and studyfox.org share one icon language.
import { memo } from 'react';
import { SvgXml } from 'react-native-svg';
import { icon as siteIcon } from '../lib/shared';
import { useColors } from '../lib/theme';

type Weight = 'ultraLight' | 'thin' | 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'heavy' | 'black';
const STROKE: Partial<Record<Weight, number>> = { ultraLight: 1.4, thin: 1.5, light: 1.7, regular: 2, medium: 2.1, semibold: 2.3, bold: 2.6, heavy: 2.8, black: 3 };

// App-only drawings (names the website set doesn't have, or where the app needs a different shape).
const APP: Record<string, string> = {
  chevron: '<path d="M9.5 6l6 6-6 6"/>',
  forward: '<path d="M9.5 6l6 6-6 6"/>',
  back: '<path d="M14.5 6l-6 6 6 6"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  share: '<path d="M12 14.5V3.5M8 7.5l4-4 4 4M7.5 10.5H6a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 6 20.5h12a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-1.5"/>',
  download: '<path d="M12 3.5v11M8 10.5l4 4 4-4M4.5 15v3.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3M14.5 12v5M12 14.5h5"/>',
  undo: '<path d="M9 14.5L4 9.5l5-5"/><path d="M4 9.5h10a5.5 5.5 0 0 1 0 11h-3"/>',
  reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4v5h5"/>',
  sync: '<path d="M19.5 9A8 8 0 0 0 5 7.5M4.5 15a8 8 0 0 0 14.5 1.5"/><path d="M19.5 4v5h-5M4.5 20v-5h5"/>',
  swipe: '<rect x="7" y="4" width="10" height="13" rx="2"/><path d="M3.5 20.5h17M17.5 18l3 2.5-3 2.5" transform="translate(0 -2.5)"/>',
  hash: '<path d="M9.5 4l-2 16M16.5 4l-2 16M4.5 9h16M3.5 15h16"/>',
  doc: '<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h6"/>',
  hand: '<path d="M8 12.5V6a1.5 1.5 0 0 1 3 0v5M11 10V4.5a1.5 1.5 0 0 1 3 0V10M14 10V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7.5-6.5 7.5-2.5 0-4-1.2-5.2-3.2L3.8 14a1.5 1.5 0 0 1 2.5-1.6L8 14.5"/>',
  person: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.3c1.2-2 3.1-3 5.5-3s4.3 1 5.5 3"/>',
  calendar: '<rect x="4" y="5" width="16" height="15.5" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
  logout: '<path d="M14 4.5H6.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5H14M10 12h10.5M17 8.5l3.5 3.5-3.5 3.5"/>',
  sparkle: '<path d="M11 3.5c.6 3.8 2.2 5.4 6 6-3.8.6-5.4 2.2-6 6-.6-3.8-2.2-5.4-6-6 3.8-.6 5.4-2.2 6-6zM18 14.5c.3 1.8 1 2.5 2.5 2.8-1.5.3-2.2 1-2.5 2.7-.3-1.7-1-2.4-2.5-2.7 1.5-.3 2.2-1 2.5-2.8z"/>',
  xmarkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/>',
  checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
  graduation: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c1.5 1.5 3.4 2.3 5.5 2.3s4-.8 5.5-2.3v-4.5M21.5 9.5v5"/>',
  skip: '<path d="M5 6l6 6-6 6M12.5 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeSlash: '<path d="M10 5.7A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4M6.6 6.9C3.9 8.6 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2M4 4l16 16"/>',
  strike: '<path d="M4.5 12h15M16.5 7.5c-.6-1.8-2.4-3-4.5-3-2.7 0-4.5 1.5-4.5 3.5 0 1.3.7 2.4 2.5 3M7.5 16.5c.6 1.8 2.4 3 4.5 3 2.7 0 4.5-1.5 4.5-3.5 0-.7-.2-1.3-.5-1.8"/>',
  chartBar: '<path d="M4 20.5h16M6.5 20.5v-6M11 20.5v-11M15.5 20.5V12M20 20.5V6"/>',
  support: '<path d="M4.5 18.5V7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v7a2.5 2.5 0 0 1-2.5 2.5H8z"/><path d="M10 9a2 2 0 1 1 2.5 2c-.3.2-.5.5-.5.8v.4M12 14h.01"/>',
  test2: '<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12z"/><path d="M14 3.5V8h4.5M9 13l1.5 1.5 3-3"/>',
  learn: '<path d="M12 5.5v13M12 5.5A3 3 0 0 0 6.5 6 3 3 0 0 0 4.5 11a3 3 0 0 0 1 5 3 3 0 0 0 6.5 2.5M12 5.5A3 3 0 0 1 17.5 6a3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-6.5 2.5"/>',
  match: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M14.5 16.5l1.8 1.8 3.2-3.3"/>',
  person2: '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19.5c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5M15.5 5a3.5 3.5 0 0 1 0 7M17.5 14.2c2 .7 3.2 2.6 3.5 5.3"/>',
  rush: '<circle cx="12" cy="12" r="8.5"/><path d="M13 6.5l-4.5 6.5h3.5l-1 4.5 4.5-6.5H12z"/>',
};

// App icon name -> drawing: [app drawing or website icon name, filled?]
const ALIAS: Record<string, [string, boolean?]> = {
  check: ['check'], plus: ['plus'], paste: ['clipboard'], link: ['link'], trash: ['trash'], edit: ['edit'], pen: ['edit'],
  star: ['star'], starFill: ['star', true], shuffle: ['shuffle'], swap: ['swap'], cards: ['cards'], test: ['clipboard'],
  bolt: ['bolt'], timer: ['timer'], target: ['target'], flame: ['flame'], grid: ['hash'], ruler: ['ruler'], calculator: ['calculator'],
  book: ['book'], bookFill: ['book'], globe: ['globe'], mail: ['mail'], moon: ['contrast'], search: ['search'], instagram: ['instagram'],
  heart: ['heart'], trophy: ['trophy'], home: ['home'], bell: ['bell'], bookmark: ['bookmark'], bookmarkFill: ['bookmark', true],
  pause: ['pause'], puzzle: ['puzzle'], news: ['news'], power: ['power'], down: ['down'], up: ['up'], users: ['users'], brain: ['brain'],
  megaphone: ['megaphone'], chart: ['chart'],
};

export type IconName = string;

function xmlFor(name: string, color: string, weight: Weight): string {
  const [key, fill] = ALIAS[name] || [name, false];
  const sw = STROKE[weight] ?? 2;
  if (APP[key]) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${APP[key].replace(/currentColor/g, color)}</svg>`;
  }
  // Website icons, course icons, socials, SAT/ACT drawings.
  return siteIcon(key, { fill: !!fill })
    .replace(/ class="[^"]*"| aria-hidden="true"/g, '')
    .replace(/stroke-width="2"/, `stroke-width="${sw}"`)
    .replace(/currentColor/g, color);
}

function Icon({ name, size = 20, color, weight = 'regular' }: { name: IconName; size?: number; color?: string; weight?: Weight }) {
  const c = useColors();
  const tint = color || c.label;
  return <SvgXml xml={xmlFor(name, tint, weight)} width={size} height={size} color={tint} />;
}
export default memo(Icon);
