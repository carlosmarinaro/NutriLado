import puppeteer, { Browser } from "puppeteer";
import Handlebars from "handlebars";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { writeFile } from "node:fs/promises";

const TEMPLATES_BASE = join(process.cwd(), "skills");
const OUTPUT_BASE = join(process.cwd(), "public", "generated");
const TOKENS_CSS = readFileSync(
  join(process.cwd(), "brand", "tokens.css"),
  "utf8",
);

// Browser reutilizable entre renders (más rápido)
let browserPromise: Promise<Browser> | null = null;
function getBrowser(): Promise<Browser> {
  if (!browserPromise) {
    browserPromise = puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  }
  return browserPromise;
}

export interface RenderSpec {
  skill: string;            // ej. 'carousel-ig'
  template: string;         // ej. 'hook-slide'
  width: number;
  height: number;
  data: Record<string, any>;
  outputPath: string;       // relativo a public/generated/
  scale?: number;           // 1 = nativo, 2 = retina, 3 = print
}

/**
 * Renderiza un template HTML a PNG.
 * El template usa Handlebars para variables.
 * tokens.css se inyecta inline para evitar resolución de rutas.
 */
export async function renderToPng(spec: RenderSpec): Promise<string> {
  const {
    skill,
    template,
    width,
    height,
    data,
    outputPath,
    scale = 2,
  } = spec;

  const templatePath = join(TEMPLATES_BASE, skill, "templates", `${template}.html`);
  if (!existsSync(templatePath)) {
    throw new Error(`Template no encontrado: ${templatePath}`);
  }

  let html = readFileSync(templatePath, "utf8");

  // Inyectar tokens.css inline reemplazando el @import
  html = html.replace(
    /@import url\(["']\.\.\/\.\.\/\.\.\/brand\/tokens\.css["']\);?/,
    tokensCSSAsString(),
  );

  // Compilar con Handlebars
  const compiled = Handlebars.compile(html);
  const finalHtml = compiled(data);

  const browser = await getBrowser();
  const page = await browser.newPage();

  await page.setViewport({
    width,
    height,
    deviceScaleFactor: scale,
  });

  await page.setContent(finalHtml, { waitUntil: "networkidle0" });

  // Esperar fonts si hay custom fonts
  await page.evaluateHandle("document.fonts.ready");

  const fullOutput = join(OUTPUT_BASE, outputPath);
  mkdirSync(dirname(fullOutput), { recursive: true });

  await page.screenshot({
    path: fullOutput as `${string}.png`,
    type: "png",
    omitBackground: false,
    clip: { x: 0, y: 0, width, height },
  });

  await page.close();

  // Retornar path público (sin /public/)
  return `/generated/${outputPath}`;
}

function tokensCSSAsString(): string {
  return TOKENS_CSS;
}

export async function closeBrowser(): Promise<void> {
  if (browserPromise) {
    const b = await browserPromise;
    await b.close();
    browserPromise = null;
  }
}
