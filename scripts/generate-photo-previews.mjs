import { readdir, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = join(root, "public");
const imageRoot = join(publicRoot, "images");
const previews = {};

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const filename = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collect(filename);
    } else if (entry.name.endsWith(".webp")) {
      const preview = await sharp(filename)
        .resize({ width: 24, height: 32, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 40 })
        .toBuffer();
      const src = `/${relative(publicRoot, filename).replaceAll("\\", "/")}`;
      previews[src] = `data:image/webp;base64,${preview.toString("base64")}`;
    }
  }
}

await collect(imageRoot);
await writeFile(join(root, "data/photo-previews.json"), `${JSON.stringify(previews, null, 2)}\n`);
console.log(`${Object.keys(previews).length} aperçus générés dans data/photo-previews.json`);
