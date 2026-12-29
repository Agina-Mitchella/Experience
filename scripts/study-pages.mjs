// Render the portfolio PDFs on the server so visitors only fetch the pages they read.
import { createCanvas } from '@napi-rs/canvas';
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { dirname, join, sep } from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import sharp from 'sharp';

const pdfDir = dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'));

const source = study => readFile('public/work-samples/mitchella-agina-' + study.id + '.pdf');

async function open(study) {
  const bytes = await source(study);
  const pdf = await getDocument({
    data: new Uint8Array(bytes),
    standardFontDataUrl: join(pdfDir, 'standard_fonts') + sep,
    isEvalSupported: false,
  }).promise;
  if (pdf.numPages !== study.pages) throw new Error('Check page count for ' + study.id);
  return pdf;
}

async function render(pdf, number, ratio) {
  const page = await pdf.getPage(number);
  const base = page.getViewport({ scale: 1 });
  if (Math.abs(base.width / base.height - ratio) > 0.001) throw new Error('Unexpected dimensions on page ' + number);
  const viewport = page.getViewport({ scale: 1920 / base.width });
  const canvas = createCanvas(1920, Math.round(viewport.height));
  try {
    await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
    const raw = { width: canvas.width, height: canvas.height, channels: 4 };
    const image = sharp(canvas.data(), { raw }).removeAlpha();
    const [small, large, text] = await Promise.all([
      image.clone().resize(840).webp({ quality: 83, effort: 1 }).toBuffer(),
      image.webp({ quality: 85, effort: 1 }).toBuffer(),
      page.getTextContent(),
    ]);
    return { small, large, text: text.items.map(item => item.str).join(' ') };
  } finally {
    page.cleanup();
    canvas.width = canvas.height = 1;
  }
}

export async function buildPages(studies, output) {
  // Reuse unchanged studies across builds. A partial build is never a cache hit.
  const renderer = await readFile('scripts/study-pages.mjs');
  for (const study of studies) {
    const key = createHash('sha256').update(renderer).update(JSON.stringify(study))
      .update(await source(study)).digest('hex');
    const folder = join('node_modules/.cache/study-pages', key);
    const target = join(output, 'reader-pages', study.id);
    await mkdir(folder, { recursive: true });
    const files = new Set(await readdir(folder));
    if (files.has('text.json') && files.size === study.pages * 2 + 1) {
      await cp(folder, target, { recursive: true });
      continue;
    }
    const pdf = await open(study);
    const text = [];
    try {
      for (let n = 1; n <= study.pages; n++) {
        const page = await render(pdf, n, study.ratio);
        text.push(page.text);
        await Promise.all([
          writeFile(join(folder, n + '.webp'), page.small),
          writeFile(join(folder, n + '-large.webp'), page.large),
        ]);
      }
      await writeFile(join(folder, 'text.json'), JSON.stringify(text));
      await cp(folder, target, { recursive: true });
      console.log('Rendered ' + study.id + ' (' + text.length + ' pages)');
    } finally {
      await pdf.destroy();
    }
  }
}

// Only render requested pages during local development.
export async function servePage(studies, path, response, next) {
  const match = /^\/([a-z-]+)\/(text\.json|(\d+)(-large)?\.webp)$/.exec(path.split('?')[0]);
  const study = match && studies.find(item => item.id === match[1]);
  if (!study) return next();
  const number = Number(match[3]);
  const isText = match[2] === 'text.json';
  if (!isText && !(number >= 1 && number <= study.pages)) return next();
  const pdf = await open(study);
  try {
    if (isText) {
      const text = [];
      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n);
        text.push((await page.getTextContent()).items.map(item => item.str).join(' '));
      }
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify(text));
    } else {
      const page = await render(pdf, number, study.ratio);
      response.setHeader('Content-Type', 'image/webp');
      response.end(match[4] ? page.large : page.small);
    }
  } finally {
    await pdf.destroy();
  }
}
