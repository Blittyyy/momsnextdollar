/**
 * Build 1200×630 JPG Open Graph images from licensed photography + brand wordmark.
 * Default: homepage hero. Articles: featured WebP cropped to OG ratio.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WIDTH = 1200;
const HEIGHT = 630;
const publicDir = path.join(root, 'public');
const articlesDir = path.join(root, 'src', 'content', 'articles');
const ogArticlesDir = path.join(publicDir, 'images', 'og');
const heroPath = path.join(publicDir, 'images', 'homepage', 'hero-mom-working-1920.webp');
const wordmarkPath = path.join(publicDir, 'images', 'brand', 'moms-next-dollar-wordmark.png');
const defaultOut = path.join(publicDir, 'og-default.jpg');

fs.mkdirSync(ogArticlesDir, { recursive: true });

async function composeOg(photoPath, outPath, { withWordmark = false } = {}) {
  const base = sharp(photoPath).rotate().resize(WIDTH, HEIGHT, {
    fit: 'cover',
    position: 'attention',
  });

  if (!withWordmark || !fs.existsSync(wordmarkPath)) {
    await base.jpeg({ quality: 82, mozjpeg: true }).toFile(outPath);
    return;
  }

  const wordmark = await sharp(wordmarkPath)
    .resize({ width: 420, withoutEnlargement: true })
    .png()
    .toBuffer();
  const meta = await sharp(wordmark).metadata();
  const wmH = meta.height ?? 180;
  const pad = 36;
  const barH = wmH + pad * 2;

  const bar = await sharp({
    create: {
      width: WIDTH,
      height: barH,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 0.92 },
    },
  })
    .png()
    .toBuffer();

  const photoBuf = await base.png().toBuffer();
  await sharp(photoBuf)
    .composite([
      { input: bar, top: HEIGHT - barH, left: 0 },
      { input: wordmark, top: HEIGHT - barH + pad, left: pad },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);
}

await composeOg(heroPath, defaultOut, { withWordmark: true });
console.log('wrote', path.relative(root, defaultOut));

const mdFiles = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.md'));
let count = 0;
for (const file of mdFiles) {
  const raw = fs.readFileSync(path.join(articlesDir, file), 'utf8');
  const slug = file.replace(/\.md$/, '');
  const imgMatch = raw.match(/featuredImage:\s*([^\s]+)/);
  if (!imgMatch) continue;
  const featuredRel = imgMatch[1].trim();
  const featuredAbs = path.join(publicDir, featuredRel.replace(/^\//, ''));
  if (!fs.existsSync(featuredAbs)) {
    console.warn('missing featured image', featuredRel);
    continue;
  }
  const out = path.join(ogArticlesDir, `${slug}.jpg`);
  await composeOg(featuredAbs, out, { withWordmark: false });
  count += 1;
}
console.log(`wrote ${count} article OG JPGs to public/images/og/`);
