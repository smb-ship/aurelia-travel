// Automatic photo discovery. Drop images into public/images/<folder>/ named after an item's slug
// (e.g. public/images/destinations/kyoto.jpg) and they appear on the site. No code changes needed.
import fs from 'node:fs';
import path from 'node:path';

const EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

function list(folder: string): string[] {
  try { return fs.readdirSync(path.join(process.cwd(), 'public', 'images', folder)); } catch { return []; }
}

/** Returns "/images/<folder>/<file>" if a matching image exists (case-insensitive), otherwise undefined. */
export function findPhoto(folder: string, name: string): string | undefined {
  const target = name.toLowerCase();
  const file = list(folder).find((f) => {
    const i = f.lastIndexOf('.');
    return i > 0 && f.slice(0, i).toLowerCase() === target && EXT.includes(f.slice(i + 1).toLowerCase());
  });
  return file ? `/images/${folder}/${encodeURIComponent(file)}` : undefined;
}

/** Makes `photo` (and optionally `gallery`) on each item resolve from the folder every time it is read. */
export function attachPhotos<T extends { slug: string; photo?: string; gallery?: (string | undefined)[] }>(items: T[], folder: string, gallery = false): T[] {
  for (const it of items) {
    const manualPhoto = it.photo;
    const manualGallery = it.gallery;
    Object.defineProperty(it, 'photo', { enumerable: true, configurable: true, get: () => findPhoto(folder, it.slug) ?? manualPhoto });
    if (gallery) {
      Object.defineProperty(it, 'gallery', {
        enumerable: true, configurable: true,
        get: () => {
          const g = [1, 2, 3, 4, 5, 6].map((n) => findPhoto(folder, `${it.slug}-${n}`));
          return g.some(Boolean) ? g : manualGallery;
        },
      });
    }
  }
  return items;
}
