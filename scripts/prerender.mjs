import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const DIST_SSR = path.join(ROOT, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT, 'public');

/**
 * Generates a real 1200x630 Open Graph PNG using pure Node.js zlib (zero external deps).
 * Renders a vibrant Lucknow poster frame in Ojas's brand colour tokens (#FF2E93, #FFE45C, #17205E, #00A6A6).
 */
function writeOgPng(outPath) {
  const width = 1200;
  const height = 630;
  const raw = Buffer.alloc((width * 3 + 1) * height);

  const hex = (h) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];

  const pink = hex('#FF2E93');
  const turmeric = hex('#FFC800');
  const lemon = hex('#FFE45C');
  const navy = hex('#17205E');
  const peacock = hex('#00A6A6');
  const cream = hex('#F6EBD3');
  const ink = hex('#1B1220');

  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 3 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < width; x++) {
      let c = pink;

      // Outer border frame
      if (x < 22 || x >= width - 22 || y < 22 || y >= height - 22) {
        c = ink;
      } else if (x < 46 || x >= width - 46 || y < 46 || y >= height - 46) {
        // Yellow bulb-dot border
        const bx = ((x - 22) % 32) - 16;
        const by = ((y - 22) % 32) - 16;
        c = bx * bx + by * by < 42 ? lemon : navy;
      } else if (x >= 110 && x <= 1090 && y >= 100 && y <= 530) {
        // Hard ink shadow
        if (x > 1076 || y > 516) {
          c = ink;
        } else if (x < 118 || x > 1068 || y < 108 || y > 508) {
          c = ink;
        } else {
          // Cream poster panel with bold geometric emblem bands
          c = cream;
          if (y >= 136 && y <= 172 && x >= 150 && x <= 440) c = turmeric;
          if (y >= 200 && y <= 340 && x >= 150 && x <= 740) c = pink;
          if (y >= 360 && y <= 465 && x >= 150 && x <= 680) c = navy;
          // Right circular OA sticker medallion
          const dx = x - 910;
          const dy = y - 310;
          const d2 = dx * dx + dy * dy;
          if (d2 < 126 * 126) c = ink;
          if (d2 < 116 * 116) c = lemon;
          if (d2 < 96 * 96) c = peacock;
          if (d2 < 68 * 68) c = turmeric;
          if (d2 < 34 * 34) c = pink;
        }
      }

      const idx = rowStart + 1 + x * 3;
      raw[idx] = c[0];
      raw[idx + 1] = c[1];
      raw[idx + 2] = c[2];
    }
  }

  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let val = n;
    for (let k = 0; k < 8; k++) {
      val = val & 1 ? 0xedb88320 ^ (val >>> 1) : val >>> 1;
    }
    crcTable[n] = val >>> 0;
  }

  const crc32 = (buf) => {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  };

  const makeChunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);

  fs.writeFileSync(outPath, png);
}

async function run() {
  const ssrEntry = path.join(DIST_SSR, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntry).href);
  const appHtml = render();

  const indexPath = path.join(DIST, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');

  // Preload ONLY Baloo Bhai 2 (latin-800) and Shrikhand (latin-400) WOFF2 per section 5
  const assetsDir = path.join(DIST, 'assets');
  const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  const preloadTargets = assetFiles.filter(
    (f) =>
      f.endsWith('.woff2') &&
      (f.startsWith('baloo-bhai-2-latin-800') || f.startsWith('shrikhand-latin-400')),
  );
  const preloadTags = preloadTargets
    .map(
      (f) =>
        `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`,
    )
    .join('\n');

  // Build JSON-LD Person + WebSite at build time with '<' escaped as \u003c
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'Ojas Awasthi',
        alternateName: 'ओजस अवस्थी',
        url: 'https://ojas-nukkad.vercel.app/',
        image: 'https://ojas-nukkad.vercel.app/images/ojas.jpg',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lucknow',
          addressCountry: 'India',
        },
        sameAs: [
          'https://ojasawasthii.vercel.app',
          'https://www.linkedin.com/in/ojassawasthi',
          'https://www.instagram.com/_ojas0001_',
          'https://t.me/ojasawasthiiii',
          'https://ojas-newsletter.beehiiv.com/subscribe',
        ],
      },
      {
        '@type': 'WebSite',
        name: 'Ojas Awasthi | Personal Website',
        url: 'https://ojas-nukkad.vercel.app/',
        description:
          'The personal website of Ojas Awasthi from Lucknow: his story, books, interests and ways to reach him.',
      },
    ],
  };

  const jsonLdScript = `    <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`;

  html = html
    .replace('<!--preload-fonts-->', preloadTags)
    .replace('<!--json-ld-->', jsonLdScript)
    .replace('<!--app-html-->', appHtml);

  fs.writeFileSync(indexPath, html, 'utf8');

  // Ensure OG PNG exists in both public/ and dist/
  writeOgPng(path.join(PUBLIC_DIR, 'og-image.png'));
  writeOgPng(path.join(DIST, 'og-image.png'));

  // Remove leaked reference attachments if present and clean dist-ssr
  const leaked = path.join(DIST, 'assets', 'aistudio');
  if (fs.existsSync(leaked)) {
    fs.rmSync(leaked, { recursive: true, force: true });
  }
  if (fs.existsSync(DIST_SSR)) {
    fs.rmSync(DIST_SSR, { recursive: true, force: true });
  }
}

run().catch((err) => {
  process.stderr.write(String(err) + '\n');
  process.exit(1);
});
