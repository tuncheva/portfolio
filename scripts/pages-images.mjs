// Run after the GitHub Pages build: adds smaller WebP copies of every photo in
// out/images, e.g. tina.jpeg -> tina-640.webp. The originals stay untouched.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const widths = JSON.parse(await readFile("src/lib/pagesImageWidths.json", "utf8"));

const files = (await readdir("out/images", { recursive: true })).filter((file) =>
  /\.(jpe?g|png)$/i.test(file),
);

await Promise.all(
  files.flatMap((file) =>
    widths.map((width) =>
      sharp(path.join("out/images", file))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join("out/images", file.replace(/\.\w+$/, `-${width}.webp`))),
    ),
  ),
);

console.log(`Resized ${files.length} photos to ${widths.join(", ")} px`);
