import { defineConfig } from 'vite';
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Keep original media in public for future edits, but avoid shipping duplicates.
function omitReplacedMedia() {
  let output;
  return {
    name: 'omit-replaced-media',
    apply: 'build',
    configResolved(config) { output = resolve(config.root, config.build.outDir); },
    closeBundle() {
      const removeIfReplaced = (original, replacement) => {
        if (existsSync(join(output, replacement))) rmSync(join(output, original), { force: true });
      };
      for (const dir of ['featured-videos', 'outdoor-videos', 'culture-videos']) {
        const folder = join(output, dir);
        if (!existsSync(folder)) continue;
        for (const name of readdirSync(folder)) {
          if (/\.png$/i.test(name)) removeIfReplaced(`${dir}/${name}`, `optimized/${dir}/${name.replace(/\.png$/i, '.jpg')}`);
        }
      }
      for (const path of ['featured-videos/brand-01.mp4', 'featured-videos/brand-02.mp4', 'culture-videos/04.mp4']) {
        removeIfReplaced(path, `optimized/${path}`);
      }
      removeIfReplaced('portrait-sunset-clean.png', 'optimized/portrait-sunset.jpg');
      removeIfReplaced('profile-carousel-original-corrected.png', 'optimized/profile-carousel.jpg');
      removeIfReplaced('resolve-transparent.png', 'optimized/resolve.png');
    }
  };
}

export default defineConfig({ plugins: [omitReplacedMedia()] });
