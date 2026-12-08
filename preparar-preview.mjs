// Render proporciona RENDER_EXTERNAL_URL durante la compilación.
import { readFileSync, writeFileSync } from "node:fs";
const origin = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL;
if (origin) {
  const site = new URL(origin);
  if (site.protocol !== "https:") throw new Error("La URL pública debe usar HTTPS.");
  const file = new URL("./public/index.html", import.meta.url);
  const html = readFileSync(file, "utf8").replace(/(<meta property="og:image" content=")[^"]+/, "$1" + site.origin + "/assets/images/preview.png");
  writeFileSync(file, html);
}
