import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname } from "node:path";

// Only the contact page belongs in the deploy. Keep the editorial archive in Git.
const files = [
  "index.html", "style.css", "app.js", "translations.js", "favicon.svg",
  "cesar-contreras.vcf", "avatar-pixel.png", "avatar.jpg",
  "fonts/manrope-latin-variable.woff2", "fonts/LICENSE-Manrope.txt",
  "assets/portrait.webp", "assets/icons.svg", "assets/LICENSE-Tabler.txt",
  "assets/workstation-480.webp", "assets/workstation-800.webp", "assets/workstation-1254.webp",
];

await rm("dist", { recursive: true, force: true });
for (const path of files) {
  const destination = `dist/${path}`;
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(path, destination);
}
