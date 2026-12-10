// Builds small responsive WebP variants from the original assets.
// Originals live in assets-src/ (git- and vercel-ignored); only public/img ships.
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = 'assets-src';
const OUT = 'public/img';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const P3 = { a: [0, 888], b: [896, 2104], c: [2112, 3000] }; // 3000px triptych panels
const panel = (k) => ({ left: P3[k][0], top: 0, width: P3[k][1] - P3[k][0], height: 1121 });

const L = [640, 960, 1440, 1920];
const R = [640, 960, 1200];
const M = [640, 1080];
const S = [480, 900];

const jobs = [
  ['aerial', 'oasis-retreat-center-aerial-bungalows-yoga-shala-solar-bali.jpg', L],
  ['pool-sunset', 'oasis-retreat-center-pool-bungalows-sunset-bali.png', L],
  ['shala-exterior', 'oasis-retreat-venue-yoga-shala-gym-pool-bali.png', [640, 888], panel('a')],
  ['aerial-close', 'oasis-retreat-venue-yoga-shala-gym-pool-bali.png', [640, 960, 1208], panel('b')],
  ['gym', 'oasis-retreat-venue-yoga-shala-gym-pool-bali.png', [640, 888], panel('c')],
  ['dining-bar', 'oasis-retreat-center-bali-dining-property-yoga-shala.png', [640, 888], panel('a')],
  ['shala-interior', 'oasis-retreat-center-bali-dining-property-yoga-shala.png', [640, 888], panel('c')],
  ['lounge-billiards', 'OASIS_19_RESTO.jpg', [640, 960, 1440]],
  ['common-room', 'OASIS_20_RESTO_803b4585-8653-4065-8d26-66b0ccdae3a7.jpg', [640, 960, 1440]],
  ['solar', 'oasis-bali-solar-panels-eco-retreat-energy-sustainability.jpg', [640, 800]],
  ['rice-terrace', 'Rice_terrace.jpg', [640, 1080]],
  ['ubud-terraces', 'ubud-rice-terraces-bali-retreat-guest-excursion-oasis.jpg', [640, 940]],
  ['sunrise', '13.jpg', [640, 940]],
  ['sound-healing', 'SoundHealing.jpg', S],
  ['yoga-class', 'Yoga_e9207a49-1d68-46f6-8b9c-26c469145647.jpg', S],
  ['ice-bath', 'IceBath.jpg', S],
  ['breathwork', 'Breathwork_14e6b2e1-872e-48eb-ba43-1ecb8f1a5dca.jpg', [640, 960, 1200]],
  ['massage', 'Massage.jpg', S],
  ['ubud', 'IMG_7755.jpg', S],
  ['nusa-penida', 'GOPR9157.jpg', S],
  ['kecak', 'IMG_5801.jpg', S],
  ['batur', 'IMG_7456.jpg', S],
  ['dance-pool', 'Dance_at_Oasis.jpg', S],
  ['live-music', 'Live_Music_Oasis.jpg', S],
  ['legong', 'Balinese_dancers.jpg', S],
  ['photographer', 'Oasis_Professional_Photographer_1.jpg', S],
  ['shoot-pool', 'Oasis_Professional_Photographer_2.jpg', S],
  ['menu-bbq', 'bbq.png', [600, 1000]],
  ['menu-canapes', '1_6f4c4e0d-8c93-4f6a-8d9b-a95274fce729.png', [600, 1000]],
  ['menu-buffet', '1_f707407e-4813-4db4-ae47-4a351912fd3f.png', [600, 1000]],
  ['room-butterfly', 'OASIS_159_BUNGALOW1_4166128d-11b2-4b67-abb7-7568173945e7.jpg', R],
  ['room-seashell', 'OASIS_175_BUNGALOW2.jpg', R],
  ['room-cocoon', 'OASIS_320_BUNGALOW3_b36d4a7d-b930-48f9-a54f-22c2eacc5a92.jpg', R],
  ['room-shri-chakra', 'OASIS_185_BUNGALOW4_55d4c2c7-6b6b-404a-a413-ec34380cfd16.jpg', R],
  ['room-premium-king', 'OASIS_229_HOTELRICEFIELD_a1b70c22-272b-4646-bd47-da3067113323.jpg', R],
  ['room-king', 'OASIS_268_HOTELBLACK_e59b55ff-0d00-472d-9c7b-6ffd92b0993b.jpg', R],
  ['room-king-white', 'OASIS_267_HOTELWHITE.jpg', R],
  ['room-shared', 'OASIS_250_HOTELDOUBLE.jpg', R],
  ['room-quad', 'OASIS_286_HOTELQUAD_8da3fb37-2cb6-4780-b456-e4d607698a7f.jpg', R],
  ['room-bathroom', 'OASIS_195_BUNGALOWWHITEBATHROOM_e483a554-5b68-41e7-8b11-8ebf4e60aeca.jpg', R],
  ['bungalow-pool', 'OASIS_207_BUNGALOW_7fae3d35-c0da-4b59-abce-d74b0547bcae.jpg', [480, 960]],
  ['plan-first', 'Oasis_Layout_FF.png', [960, 1920]],
  ['plan-second', 'Oasis_Layout_SF.png', [960, 1920]],
];

const manifest = {};
let total = 0;
for (const [name, file, widths, crop] of jobs) {
  let base = sharp(path.join(SRC, file)).rotate();
  if (crop) base = base.extract(crop);
  const meta = crop ? { width: crop.width, height: crop.height } : await sharp(path.join(SRC, file)).metadata();
  const variants = [];
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    if (variants.includes(width)) continue;
    const out = `${name}-${width}.webp`;
    const q = name.startsWith('plan') || name.startsWith('menu') ? 82 : width > 1400 ? 62 : width > 900 ? 66 : 70;
    const info = await base.clone().resize({ width, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(path.join(OUT, out));
    total += info.size;
    variants.push(width);
  }
  manifest[name] = { w: meta.width, h: meta.height, widths: variants };
}

// Logos: keep originals (PNG with transparency), only trimmed of empty margins.
for (const [name, file, width] of [['logo-oasis', 'oasis-logo.png', 360], ['logo-wherenext-white', 'wherenext-white-logo.png', 560]]) {
  const info = await sharp(path.join(SRC, file)).trim().resize({ width, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(OUT, `${name}.png`));
  total += info.size;
  manifest[name] = { w: info.width, h: info.height, widths: [info.width] };
}
// Favicon from the Oasis logo
await sharp(path.join(SRC, 'oasis-logo.png')).trim().resize(180, 180, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } }).png().toFile('app/icon.png');

fs.writeFileSync('lib/images.json', JSON.stringify(manifest, null, 1));
console.log('images:', Object.keys(manifest).length, 'total', (total / 1024 / 1024).toFixed(2), 'MB');
