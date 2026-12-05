import { build } from "vite";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { siteRoutes } from "./routes.mjs";
const output =
  process.env.SITE_BUILD_DIR || "dist";
await build({ build: { outDir: resolve(output) } });
const html = await readFile(resolve(output, "index.html"), "utf8");
await writeFile(resolve(output, "404.html"), html);
for (const route of siteRoutes) {
  await mkdir(resolve(output, route), { recursive: true });
  await writeFile(resolve(output, route, "index.html"), html);
}
