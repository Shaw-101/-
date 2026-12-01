import { defineConfig } from 'vite';
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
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
      for (const [original, replacement] of [
        ['featured-videos/brand-01.mp4', 'optimized/featured-videos/brand-01.mp4'],
        ['featured-videos/brand-02.mp4', 'optimized/featured-videos/brand-02-pages.mp4'],
        ['optimized/featured-videos/brand-02.mp4', 'optimized/featured-videos/brand-02-pages.mp4'],
        ['culture-videos/04.mp4', 'optimized/culture-videos/04.mp4'],
        ['outdoor-videos/05.mp4', 'optimized/outdoor-videos/05.mp4']
      ]) removeIfReplaced(original, replacement);
      removeIfReplaced('profile-carousel-original-corrected.png', 'optimized/profile-carousel.jpg');
      removeIfReplaced('resolve-transparent.png', 'optimized/resolve.png');
      const oversized = [];
      const inspect = folder => {
        for (const entry of readdirSync(folder, { withFileTypes: true })) {
          const fullPath = join(folder, entry.name);
          if (entry.isDirectory()) inspect(fullPath);
          else if (entry.isFile() && statSync(fullPath).size > 25 * 1024 * 1024) oversized.push(fullPath);
        }
      };
      inspect(output);
      if (oversized.length) throw new Error(`Cloudflare Pages 单文件上限为 25 MiB，以下文件超限：\n${oversized.join('\n')}`);
    }
  };
}

export default defineConfig({ plugins: [omitReplacedMedia()] });
