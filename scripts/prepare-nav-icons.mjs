import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stripPath = path.join(
  process.env.USERPROFILE || '',
  '.cursor/projects/c-Users-Bryan-Blitman-Desktop-Momsidehustle/assets/763f3b4e-32ed-44f7-8716-4f68af904af1-830b987b-bc99-4b78-ae62-1c74179cbe51.png',
);
const outDir = path.join(root, 'public/images/brand/nav');
fs.mkdirSync(outDir, { recursive: true });

const meta = await sharp(stripPath).metadata();
console.log('strip', meta.width, meta.height);

const names = [
  'side-hustles',
  'make-money-online',
  'sell-from-home',
  'home-businesses',
  'platforms',
];

const w = meta.width;
const h = meta.height;
const sliceW = Math.floor(w / 5);
const TARGET = 192;

async function blackToTransparent(inputBuffer) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 35 && data[i + 1] < 35 && data[i + 2] < 35) {
      data[i + 3] = 0;
    }
  }

  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toBuffer();
}

for (let i = 0; i < 5; i++) {
  const left = i * sliceW;
  const width = i === 4 ? w - left : sliceW;

  const slicePng = await sharp(stripPath)
    .extract({ left, top: 0, width, height: h })
    .png()
    .toBuffer();

  const transparent = await blackToTransparent(slicePng);
  const trimmed = await sharp(transparent).trim({ threshold: 15 }).png().toBuffer();
  const tmeta = await sharp(trimmed).metadata();

  const outPath = path.join(outDir, `nav-${names[i]}.webp`);
  await sharp({
    create: {
      width: TARGET,
      height: TARGET,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: await sharp(trimmed)
          .resize(TARGET - 16, TARGET - 16, {
            fit: 'contain',
            background: { r: 0, g: 0, b: 0, alpha: 0 },
          })
          .png()
          .toBuffer(),
        gravity: 'centre',
      },
    ])
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(outPath);

  const outMeta = await sharp(outPath).metadata();
  console.log(
    names[i],
    'trimmed',
    tmeta.width,
    'x',
    tmeta.height,
    '->',
    outMeta.width,
    'x',
    outMeta.height,
    path.basename(outPath),
  );
}

const logoPng = path.join(root, 'public/images/brand/moms-next-dollar-logo.png');
if (fs.existsSync(logoPng)) {
  await sharp(logoPng)
    .resize({ width: 480, withoutEnlargement: true })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(path.join(root, 'public/images/brand/moms-next-dollar-logo.webp'));
  console.log('wrote logo webp');
}
